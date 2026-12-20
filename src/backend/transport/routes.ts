import crypto from 'node:crypto';
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { AuthPrincipal, AuthService } from '../auth/authService.ts';
import { Clock } from '../domain/clock.ts';
import { TrainingRealtimeHub } from '../realtime/broker.ts';
import { BakeryRepository } from '../repositories/bakeryRepository.ts';
import { CurriculumService } from '../services/curriculumService.ts';
import { RecipeService } from '../services/recipeService.ts';
import { SimulationService } from '../services/simulationService.ts';
import { ApiSuccessEnvelope, AppError, UserRole } from '../types/domain.ts';
import {
  adminCreateUserSchema,
  auditQuerySchema,
  bootstrapAdminSchema,
  createCohortSchema,
  enrollTraineeSchema,
  injectFaultSchema,
  listRecipesQuerySchema,
  listSessionsQuerySchema,
  loginSchema,
  overrideEvaluationSchema,
  registerSchema,
  scaleRecipeSchema,
  sessionActionSchema,
  startSessionSchema,
  transitionStageSchema,
  updateEnvironmentSchema,
  updateRoleSchema,
  verifyScalingSchema,
} from './schemas.ts';

declare module 'fastify' {
  interface FastifyRequest {
    principal?: AuthPrincipal;
  }
}

export interface RouteDependencies {
  repo: BakeryRepository;
  authService: AuthService;
  recipeService: RecipeService;
  simulationService: SimulationService;
  curriculumService: CurriculumService;
  hub: TrainingRealtimeHub;
  clock: Clock;
}

function ok<T>(
  data: T,
  meta?: ApiSuccessEnvelope<T>['meta']
): ApiSuccessEnvelope<T> {
  return {
    ok: true,
    data,
    ...(meta ? { meta } : {}),
  };
}

function hashBody(body: unknown): string {
  return crypto
    .createHash('sha256')
    .update(JSON.stringify(body ?? {}))
    .digest('hex');
}

async function runIdempotent(
  req: FastifyRequest,
  reply: FastifyReply,
  deps: RouteDependencies,
  statusCodeOnCreate: number,
  executor: () => Promise<ApiSuccessEnvelope<unknown>> | ApiSuccessEnvelope<unknown>
): Promise<void> {
  const rawKey = req.headers['idempotency-key'];
  const key = typeof rawKey === 'string' ? rawKey.trim() : '';

  if (!key) {
    const result = await executor();
    void reply.status(statusCodeOnCreate).send(result);
    return;
  }

  const actorId = req.principal?.userId ?? 'anonymous';
  const reqHash = hashBody(req.body);
  const routePath = req.url.split('?')[0];

  const existing = deps.repo.getIdempotencyRecord(key, actorId, req.method, routePath);
  if (existing) {
    if (existing.requestHash !== reqHash) {
      throw new AppError(
        409,
        'IDEMPOTENCY_CONFLICT',
        'Idempotency-Key was already used with a different request payload.'
      );
    }
    const parsed = JSON.parse(existing.responseJson) as ApiSuccessEnvelope<unknown>;
    void reply.status(existing.statusCode).send({
      ...parsed,
      meta: { ...(parsed.meta ?? {}), idempotentReplay: true },
    });
    return;
  }

  const result = await executor();
  const nowMs = deps.clock.nowMs();
  deps.repo.saveIdempotencyRecord({
    key,
    actorUserId: actorId,
    method: req.method,
    path: routePath,
    requestHash: reqHash,
    statusCode: statusCodeOnCreate,
    responseJson: JSON.stringify(result),
    createdAt: new Date(nowMs).toISOString(),
    expiresAt: new Date(nowMs + 24 * 3600 * 1000).toISOString(),
  });
  void reply.status(statusCodeOnCreate).send(result);
}

export function registerBakeryRoutes(
  fastify: FastifyInstance,
  deps: RouteDependencies
): void {
  const requireAuth = async (req: FastifyRequest): Promise<void> => {
    const authHeader = req.headers.authorization;
    const token =
      typeof authHeader === 'string' && authHeader.startsWith('Bearer ')
        ? authHeader.slice('Bearer '.length).trim()
        : '';
    if (!token) {
      throw new AppError(401, 'UNAUTHORIZED', 'Missing Authorization Bearer token.');
    }
    const principal = await deps.authService.verifyBearerToken(token);
    if (!principal) {
      throw new AppError(401, 'UNAUTHORIZED', 'Invalid or expired authentication token.');
    }
    req.principal = principal;
  };

  const requireRoles = (...roles: UserRole[]) => {
    return async (req: FastifyRequest): Promise<void> => {
      await requireAuth(req);
      if (!req.principal || !roles.includes(req.principal.role)) {
        throw new AppError(
          403,
          'FORBIDDEN',
          `Requires one of roles: ${roles.join(', ')}.`
        );
      }
    };
  };

  // === HEALTH ===
  fastify.get('/api/v1/health', async () => {
    return ok({
      status: 'healthy',
      timestamp: deps.clock.toIso(),
      services: {
        database: 'sqlite_wal',
        realtime: 'ws_and_sse_ready',
      },
    });
  });

  // === AUTH & USERS ===
  fastify.post('/api/v1/auth/register', async (req, reply) => {
    const body = registerSchema.parse(req.body);
    const result = deps.authService.registerTrainee(body);
    return reply.status(201).send(ok(result));
  });

  fastify.post('/api/v1/auth/bootstrap-admin', async (req, reply) => {
    const body = bootstrapAdminSchema.parse(req.body);
    const result = deps.authService.bootstrapAdmin(body);
    return reply.status(201).send(ok(result));
  });

  fastify.post('/api/v1/auth/login', async (req) => {
    const body = loginSchema.parse(req.body);
    return ok(deps.authService.loginWithPassword(body.email, body.password));
  });

  fastify.get('/api/v1/auth/me', { preHandler: requireAuth }, async (req) => {
    return ok({ user: req.principal! });
  });

  fastify.post(
    '/api/v1/admin/users',
    { preHandler: requireRoles('admin') },
    async (req, reply) => {
      const body = adminCreateUserSchema.parse(req.body);
      const user = deps.authService.createInstructorOrAdminAccount(req.principal!, body);
      return reply.status(201).send(ok({ user }));
    }
  );

  fastify.patch(
    '/api/v1/admin/users/:userId/role',
    { preHandler: requireRoles('admin') },
    async (req) => {
      const { userId } = req.params as { userId: string };
      const body = updateRoleSchema.parse(req.body);
      const user = deps.authService.updateRole(req.principal!, userId, body.role);
      return ok({ user });
    }
  );

  // === RECIPES & SCALING ===
  fastify.get(
    '/api/v1/recipes',
    { preHandler: requireAuth },
    async (req) => {
      const q = listRecipesQuerySchema.parse(req.query);
      const result = deps.recipeService.listRecipes(q);
      return ok(result.items, {
        page: result.page,
        pageSize: result.pageSize,
        total: result.total,
        totalPages: result.totalPages,
      });
    }
  );

  fastify.get(
    '/api/v1/recipes/:recipeId',
    { preHandler: requireAuth },
    async (req) => {
      const { recipeId } = req.params as { recipeId: string };
      return ok(deps.recipeService.getRecipe(recipeId));
    }
  );

  fastify.post(
    '/api/v1/recipes/:recipeId/scale',
    { preHandler: requireAuth },
    async (req) => {
      const { recipeId } = req.params as { recipeId: string };
      const body = scaleRecipeSchema.parse(req.body ?? {});
      return ok(deps.recipeService.scaleRecipe(recipeId, body));
    }
  );

  // === SIMULATION SESSIONS ===
  fastify.post(
    '/api/v1/sessions',
    { preHandler: requireAuth },
    async (req, reply) => {
      const body = startSessionSchema.parse(req.body);
      await runIdempotent(req, reply, deps, 201, async () => {
        const res = await deps.simulationService.startSession(req.principal!, body);
        return ok(res);
      });
    }
  );

  fastify.get(
    '/api/v1/sessions',
    { preHandler: requireAuth },
    async (req) => {
      const q = listSessionsQuerySchema.parse(req.query);
      const result = deps.simulationService.listSessions(req.principal!, q);
      return ok(result.items, {
        page: result.page,
        pageSize: result.pageSize,
        total: result.total,
        totalPages: result.totalPages,
      });
    }
  );

  fastify.get(
    '/api/v1/sessions/:sessionId',
    { preHandler: requireAuth },
    async (req) => {
      const { sessionId } = req.params as { sessionId: string };
      return ok(deps.simulationService.getSessionDetails(req.principal!, sessionId));
    }
  );

  fastify.post(
    '/api/v1/sessions/:sessionId/scaling-check',
    { preHandler: requireAuth },
    async (req, reply) => {
      const { sessionId } = req.params as { sessionId: string };
      const body = verifyScalingSchema.parse(req.body);
      await runIdempotent(req, reply, deps, 200, async () => {
        const result = await deps.simulationService.submitScalingVerification(
          req.principal!,
          sessionId,
          body.ingredients,
          body.expectedVersion
        );
        return ok(result);
      });
    }
  );

  fastify.patch(
    '/api/v1/sessions/:sessionId/environment',
    { preHandler: requireAuth },
    async (req, reply) => {
      const { sessionId } = req.params as { sessionId: string };
      const body = updateEnvironmentSchema.parse(req.body);
      await runIdempotent(req, reply, deps, 200, async () => {
        const { expectedVersion, ...patch } = body;
        const result = await deps.simulationService.updateEnvironment(
          req.principal!,
          sessionId,
          patch,
          expectedVersion
        );
        return ok(result);
      });
    }
  );

  fastify.post(
    '/api/v1/sessions/:sessionId/actions',
    { preHandler: requireAuth },
    async (req, reply) => {
      const { sessionId } = req.params as { sessionId: string };
      const body = sessionActionSchema.parse(req.body);
      await runIdempotent(req, reply, deps, 200, async () => {
        const result = await deps.simulationService.performAction(
          req.principal!,
          sessionId,
          body.actionType,
          body.payload,
          body.expectedVersion
        );
        return ok(result);
      });
    }
  );

  fastify.post(
    '/api/v1/sessions/:sessionId/transition',
    { preHandler: requireAuth },
    async (req, reply) => {
      const { sessionId } = req.params as { sessionId: string };
      const body = transitionStageSchema.parse(req.body);
      await runIdempotent(req, reply, deps, 200, async () => {
        const result = await deps.simulationService.transitionStage(
          req.principal!,
          sessionId,
          body.targetStage,
          {
            expectedVersion: body.expectedVersion,
            forceSkipChecks: body.forceSkipChecks,
          }
        );
        return ok(result);
      });
    }
  );

  fastify.post(
    '/api/v1/sessions/:sessionId/timers/tick',
    { preHandler: requireAuth },
    async (req) => {
      const { sessionId } = req.params as { sessionId: string };
      const progress = await deps.simulationService.checkAndEmitTimers(
        req.principal!,
        sessionId
      );
      return ok({ progress });
    }
  );

  fastify.post(
    '/api/v1/sessions/:sessionId/faults',
    { preHandler: requireRoles('instructor', 'admin') },
    async (req, reply) => {
      const { sessionId } = req.params as { sessionId: string };
      const body = injectFaultSchema.parse(req.body);
      await runIdempotent(req, reply, deps, 201, async () => {
        const result = await deps.simulationService.injectFault(
          req.principal!,
          sessionId,
          body
        );
        return ok(result);
      });
    }
  );

  fastify.patch(
    '/api/v1/sessions/:sessionId/evaluation/override',
    { preHandler: requireRoles('instructor', 'admin') },
    async (req) => {
      const { sessionId } = req.params as { sessionId: string };
      const body = overrideEvaluationSchema.parse(req.body);
      const evaluation = await deps.simulationService.overrideEvaluation(
        req.principal!,
        sessionId,
        body.overrideScore,
        body.notes
      );
      return ok({ evaluation });
    }
  );

  // SSE stream fallback for live session alerts
  fastify.get(
    '/api/v1/sessions/:sessionId/events',
    { preHandler: requireAuth },
    async (req, reply) => {
      const { sessionId } = req.params as { sessionId: string };
      const details = deps.simulationService.getSessionDetails(req.principal!, sessionId);

      reply.hijack();
      reply.raw.writeHead(200, {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive',
      });
      reply.raw.write(
        `data: ${JSON.stringify({
          type: 'session.subscribed',
          sessionId,
          timestamp: deps.clock.toIso(),
          payload: {
            stage: details.session.currentStage,
            version: details.session.version,
            progress: details.progress,
          },
        })}\n\n`
      );

      const unsubscribe = deps.hub.addSseSubscriber(sessionId, reply.raw);
      req.raw.on('close', () => {
        unsubscribe();
      });
    }
  );

  // === CURRICULUM, COHORTS & PROGRESS ===
  fastify.get(
    '/api/v1/curriculum',
    { preHandler: requireAuth },
    async () => {
      return ok({ modules: deps.curriculumService.getCurriculumTree() });
    }
  );

  fastify.get(
    '/api/v1/progress/me',
    { preHandler: requireAuth },
    async (req) => {
      return ok(deps.curriculumService.getTraineeReadiness(req.principal!));
    }
  );

  fastify.get(
    '/api/v1/progress/:traineeId',
    { preHandler: requireRoles('instructor', 'admin') },
    async (req) => {
      const { traineeId } = req.params as { traineeId: string };
      return ok(deps.curriculumService.getTraineeReadiness(req.principal!, traineeId));
    }
  );

  fastify.get(
    '/api/v1/cohorts',
    { preHandler: requireAuth },
    async (req) => {
      return ok({ cohorts: deps.curriculumService.listCohorts(req.principal!) });
    }
  );

  fastify.post(
    '/api/v1/cohorts',
    { preHandler: requireRoles('instructor', 'admin') },
    async (req, reply) => {
      const body = createCohortSchema.parse(req.body);
      const cohort = deps.curriculumService.createCohort(req.principal!, body);
      return reply.status(201).send(ok({ cohort }));
    }
  );

  fastify.post(
    '/api/v1/cohorts/:cohortId/enroll',
    { preHandler: requireRoles('instructor', 'admin') },
    async (req, reply) => {
      const { cohortId } = req.params as { cohortId: string };
      const body = enrollTraineeSchema.parse(req.body);
      deps.curriculumService.enrollTraineeInCohort(req.principal!, cohortId, body.traineeId);
      return reply.status(201).send(ok({ enrolled: true, cohortId, traineeId: body.traineeId }));
    }
  );

  fastify.get(
    '/api/v1/cohorts/:cohortId/leaderboard',
    { preHandler: requireAuth },
    async (req) => {
      const { cohortId } = req.params as { cohortId: string };
      return ok(deps.curriculumService.getCohortLeaderboard(req.principal!, cohortId));
    }
  );

  // === AUDIT LOGS ===
  fastify.get(
    '/api/v1/audit-logs',
    { preHandler: requireRoles('instructor', 'admin') },
    async (req) => {
      const q = auditQuerySchema.parse(req.query);
      const result = deps.repo.listAuditLogs(q);
      return ok(result.items, {
        page: result.page,
        pageSize: result.pageSize,
        total: result.total,
        totalPages: result.totalPages,
      });
    }
  );
}
