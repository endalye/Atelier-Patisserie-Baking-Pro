import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { AuthPrincipal } from '../auth/authService.ts';
import { runInTransaction } from '../db/sqlite.ts';
import { Clock } from '../domain/clock.ts';
import {
  applyInstructorOverride,
  computeEvaluationReport,
} from '../domain/evaluationEngine.ts';
import {
  TraineeSubmittedIngredient,
  scaleRecipeFormula,
  verifyTraineeScaling,
} from '../domain/scalingEngine.ts';
import {
  StageProgressSnapshot,
  advanceBatchStage,
  assertSessionMutable,
  computeStageProgress,
  injectSessionFault,
  recordSessionAction,
  updateSessionEnvironment,
} from '../domain/simulationEngine.ts';
import { TrainingRealtimeHub } from '../realtime/broker.ts';
import { BakeryRepository, PaginatedResult } from '../repositories/bakeryRepository.ts';
import {
  AppError,
  BatchStage,
  EnvironmentTelemetry,
  EvaluationReport,
  MistakeRecord,
  SessionActionRecord,
  SessionMode,
  TrainingSession,
} from '../types/domain.ts';

export class SimulationService {
  constructor(
    private readonly db: DatabaseSync,
    private readonly repo: BakeryRepository,
    private readonly hub: TrainingRealtimeHub,
    private readonly clock: Clock
  ) {}

  private assertCanReadSession(actor: AuthPrincipal, session: TrainingSession): void {
    if (actor.role === 'admin') return;
    if (session.traineeId === actor.userId) return;
    if (actor.role === 'instructor') {
      if (!session.cohortId) return;
      const cohort = this.repo.getCohortById(session.cohortId);
      if (cohort && cohort.instructorId === actor.userId) return;
    }
    throw new AppError(
      403,
      'FORBIDDEN',
      'You do not have permission to access this training session.'
    );
  }

  private assertCanMutateTraineeSession(actor: AuthPrincipal, session: TrainingSession): void {
    if (actor.role === 'admin') return;
    if (session.traineeId === actor.userId) return;
    if (actor.role === 'instructor') {
      if (!session.cohortId) return;
      const cohort = this.repo.getCohortById(session.cohortId);
      if (cohort && cohort.instructorId === actor.userId) return;
    }
    throw new AppError(
      403,
      'FORBIDDEN',
      'You do not have permission to modify this training session.'
    );
  }

  async startSession(
    actor: AuthPrincipal,
    input: {
      recipeId: string;
      cohortId?: string | null;
      lessonId?: string | null;
      mode?: SessionMode;
      scaleFactor?: number;
      substitutions?: Record<string, string>;
      initialEnvironment?: Partial<EnvironmentTelemetry>;
    }
  ): Promise<{
    session: TrainingSession;
    progress: StageProgressSnapshot;
  }> {
    const recipe = this.repo.getRecipeById(input.recipeId);
    if (!recipe) {
      throw new AppError(404, 'NOT_FOUND', `Recipe "${input.recipeId}" not found.`);
    }

    if (input.cohortId) {
      const cohort = this.repo.getCohortById(input.cohortId);
      if (!cohort) {
        throw new AppError(404, 'NOT_FOUND', `Cohort "${input.cohortId}" not found.`);
      }
      if (actor.role === 'trainee' && !this.repo.isUserInCohort(cohort.id, actor.userId)) {
        throw new AppError(403, 'FORBIDDEN', 'Trainee is not enrolled in the specified cohort.');
      }
    }

    if (input.lessonId) {
      const lesson = this.repo.getLessonById(input.lessonId);
      if (!lesson) {
        throw new AppError(404, 'NOT_FOUND', `Lesson "${input.lessonId}" not found.`);
      }
    }

    const scaleFactor = input.scaleFactor ?? 1;
    // Validate scaling & substitutions upfront
    scaleRecipeFormula(recipe, {
      scaleFactor,
      substitutions: input.substitutions,
    });

    const firstSpec = recipe.stageSpecs[0];
    const nowIso = this.clock.toIso();
    const session: TrainingSession = {
      id: `ses_${crypto.randomUUID().replace(/-/g, '').slice(0, 12)}`,
      traineeId: actor.userId,
      cohortId: input.cohortId ?? null,
      recipeId: recipe.id,
      lessonId: input.lessonId ?? null,
      mode: input.mode ?? 'guided_practice',
      scaleFactor,
      appliedSubstitutions: input.substitutions ?? {},
      currentStage: 'MISE_EN_PLACE',
      stageStartedAt: nowIso,
      startedAt: nowIso,
      completedAt: null,
      environment: {
        ambientTempC: input.initialEnvironment?.ambientTempC ?? firstSpec?.targetAmbientTempC ?? 22,
        doughTempC: input.initialEnvironment?.doughTempC ?? recipe.targetDesiredDoughTempC,
        humidityPct: input.initialEnvironment?.humidityPct ?? 72,
        ovenDeckTempC: input.initialEnvironment?.ovenDeckTempC ?? recipe.targetOvenTempC,
        starterActivity: input.initialEnvironment?.starterActivity ?? 1.0,
      },
      actionsCompletedInStage: [],
      emittedAlerts: [],
      injectedFaults: [],
      scalingVerified: false,
      version: 1,
      updatedAt: nowIso,
    };

    runInTransaction(this.db, () => {
      this.repo.createSession(session);
      this.repo.insertAuditLog({
        id: `aud_${crypto.randomUUID().slice(0, 12)}`,
        actorUserId: actor.userId,
        actorRole: actor.role,
        action: 'SESSION_STARTED',
        entityType: 'training_session',
        entityId: session.id,
        details: {
          recipeId: recipe.id,
          scaleFactor,
          mode: session.mode,
        },
        createdAt: nowIso,
      });
    });

    const progress = computeStageProgress(session, recipe, this.clock);
    await this.hub.emitSessionEvent(
      session.id,
      session.cohortId,
      'session.state_changed',
      {
        stage: session.currentStage,
        version: session.version,
        progress,
      },
      nowIso
    );

    return { session, progress };
  }

  getSessionDetails(
    actor: AuthPrincipal,
    sessionId: string
  ): {
    session: TrainingSession;
    progress: StageProgressSnapshot;
    actions: SessionActionRecord[];
    mistakes: MistakeRecord[];
    evaluation: EvaluationReport | null;
  } {
    const session = this.repo.getSessionById(sessionId);
    if (!session) {
      throw new AppError(404, 'NOT_FOUND', `Session "${sessionId}" not found.`);
    }
    this.assertCanReadSession(actor, session);
    const recipe = this.repo.getRecipeById(session.recipeId)!;
    const progress = computeStageProgress(session, recipe, this.clock);
    const actions = this.repo.listSessionActions(sessionId);
    const mistakes = this.repo.listSessionMistakes(sessionId);
    const evaluation = this.repo.getEvaluationBySessionId(sessionId) ?? null;
    return { session, progress, actions, mistakes, evaluation };
  }

  listSessions(
    actor: AuthPrincipal,
    filters: {
      traineeId?: string;
      cohortId?: string;
      stage?: string;
      page?: number;
      pageSize?: number;
    }
  ): PaginatedResult<TrainingSession> {
    const page = Math.max(1, filters.page ?? 1);
    const pageSize = Math.min(100, Math.max(1, filters.pageSize ?? 20));
    const effectiveTraineeId =
      actor.role === 'trainee' ? actor.userId : filters.traineeId;
    return this.repo.listSessions({
      traineeId: effectiveTraineeId,
      cohortId: filters.cohortId,
      stage: filters.stage,
      page,
      pageSize,
    });
  }

  async submitScalingVerification(
    actor: AuthPrincipal,
    sessionId: string,
    submittedIngredients: TraineeSubmittedIngredient[],
    expectedVersion?: number
  ): Promise<{
    valid: boolean;
    discrepancies: ReturnType<typeof verifyTraineeScaling>['discrepancies'];
    session: TrainingSession;
    mistake: MistakeRecord | null;
  }> {
    const session = this.repo.getSessionById(sessionId);
    if (!session) throw new AppError(404, 'NOT_FOUND', `Session "${sessionId}" not found.`);
    this.assertCanMutateTraineeSession(actor, session);
    assertSessionMutable(session);

    const versionToCheck = expectedVersion ?? session.version;
    if (versionToCheck !== session.version) {
      throw new AppError(
        409,
        'VERSION_CONFLICT',
        `Expected version ${versionToCheck} does not match current version ${session.version}.`
      );
    }

    const recipe = this.repo.getRecipeById(session.recipeId)!;
    const expectedScaled = scaleRecipeFormula(recipe, {
      scaleFactor: session.scaleFactor,
      substitutions: session.appliedSubstitutions,
    });
    const verification = verifyTraineeScaling(expectedScaled, submittedIngredients);

    const nowIso = this.clock.toIso();
    let mistake: MistakeRecord | null = null;
    if (!verification.valid) {
      mistake = {
        id: `mst_${crypto.randomUUID().replace(/-/g, '').slice(0, 12)}`,
        sessionId: session.id,
        code: 'SCALING_ERROR',
        stage: session.currentStage,
        severity: verification.discrepancies.length > 2 ? 'critical' : 'major',
        pointsDeducted: Math.min(18, verification.discrepancies.length * 5),
        summary: `Scaling check failed on ${verification.discrepancies.length} ingredient(s) (${verification.discrepancies
          .slice(0, 3)
          .map((d) => `${d.ingredientName}: ${d.submittedGrams}g vs ${d.expectedGrams}g`)
          .join('; ')}).`,
        remediation:
          'Verify baker percentage multiplication against scaled total flour weight before scaling dough.',
        lessonId: 'lesson-bakers-math',
        injected: false,
        detectedAt: nowIso,
      };
    }

    const updatedSession: TrainingSession = {
      ...session,
      scalingVerified: verification.valid,
      actionsCompletedInStage: verification.valid
        ? Array.from(new Set([...session.actionsCompletedInStage, 'verify_scaling']))
        : session.actionsCompletedInStage,
      version: session.version + 1,
      updatedAt: nowIso,
    };

    runInTransaction(this.db, () => {
      this.repo.updateSessionOptimistic(updatedSession, versionToCheck);
      this.repo.insertSessionAction({
        id: `act_${crypto.randomUUID().slice(0, 12)}`,
        sessionId: session.id,
        stage: session.currentStage,
        actionType: 'submit_scaling',
        actorUserId: actor.userId,
        payload: { valid: verification.valid, discrepancies: verification.discrepancies.length },
        recordedAt: nowIso,
      });
      if (mistake) {
        this.repo.insertMistake(mistake);
      }
    });

    if (mistake) {
      await this.hub.emitSessionEvent(
        session.id,
        session.cohortId,
        'session.mistake_detected',
        { mistake },
        nowIso
      );
    }

    return {
      valid: verification.valid,
      discrepancies: verification.discrepancies,
      session: updatedSession,
      mistake,
    };
  }

  async updateEnvironment(
    actor: AuthPrincipal,
    sessionId: string,
    patch: Partial<EnvironmentTelemetry>,
    expectedVersion?: number
  ): Promise<{
    session: TrainingSession;
    progress: StageProgressSnapshot;
    mistakes: MistakeRecord[];
  }> {
    const session = this.repo.getSessionById(sessionId);
    if (!session) throw new AppError(404, 'NOT_FOUND', `Session "${sessionId}" not found.`);
    this.assertCanMutateTraineeSession(actor, session);

    const versionToCheck = expectedVersion ?? session.version;
    if (versionToCheck !== session.version) {
      throw new AppError(
        409,
        'VERSION_CONFLICT',
        `Expected version ${versionToCheck} does not match current version ${session.version}.`
      );
    }

    const recipe = this.repo.getRecipeById(session.recipeId)!;
    const outcome = updateSessionEnvironment(session, recipe, patch, this.clock);
    const nowIso = outcome.updatedSession.updatedAt;

    runInTransaction(this.db, () => {
      this.repo.updateSessionOptimistic(outcome.updatedSession, versionToCheck);
      this.repo.insertSessionAction({
        id: `act_${crypto.randomUUID().slice(0, 12)}`,
        sessionId: session.id,
        stage: session.currentStage,
        actionType: 'update_environment',
        actorUserId: actor.userId,
        payload: patch as Record<string, unknown>,
        recordedAt: nowIso,
      });
      for (const m of outcome.newMistakes) {
        this.repo.insertMistake(m);
      }
    });

    const progress = computeStageProgress(outcome.updatedSession, recipe, this.clock);
    await this.hub.emitSessionEvent(
      session.id,
      session.cohortId,
      'session.timer_tick',
      { environment: outcome.updatedSession.environment, progress },
      nowIso
    );
    for (const m of outcome.newMistakes) {
      await this.hub.emitSessionEvent(
        session.id,
        session.cohortId,
        'session.mistake_detected',
        { mistake: m },
        nowIso
      );
    }
    for (const alert of outcome.alerts) {
      await this.hub.emitSessionEvent(
        session.id,
        session.cohortId,
        'session.intervention_alert',
        { alert },
        nowIso
      );
    }

    return {
      session: outcome.updatedSession,
      progress,
      mistakes: outcome.newMistakes,
    };
  }

  async performAction(
    actor: AuthPrincipal,
    sessionId: string,
    actionType: string,
    payload: Record<string, unknown> = {},
    expectedVersion?: number
  ): Promise<{
    session: TrainingSession;
    progress: StageProgressSnapshot;
  }> {
    const session = this.repo.getSessionById(sessionId);
    if (!session) throw new AppError(404, 'NOT_FOUND', `Session "${sessionId}" not found.`);
    this.assertCanMutateTraineeSession(actor, session);

    const versionToCheck = expectedVersion ?? session.version;
    if (versionToCheck !== session.version) {
      throw new AppError(
        409,
        'VERSION_CONFLICT',
        `Expected version ${versionToCheck} does not match current version ${session.version}.`
      );
    }

    const recipe = this.repo.getRecipeById(session.recipeId)!;
    const outcome = recordSessionAction(session, recipe, actionType, this.clock);
    const nowIso = outcome.updatedSession.updatedAt;

    runInTransaction(this.db, () => {
      this.repo.updateSessionOptimistic(outcome.updatedSession, versionToCheck);
      this.repo.insertSessionAction({
        id: `act_${crypto.randomUUID().slice(0, 12)}`,
        sessionId: session.id,
        stage: session.currentStage,
        actionType,
        actorUserId: actor.userId,
        payload,
        recordedAt: nowIso,
      });
    });

    const progress = computeStageProgress(outcome.updatedSession, recipe, this.clock);
    for (const alert of outcome.alerts) {
      await this.hub.emitSessionEvent(
        session.id,
        session.cohortId,
        'session.intervention_alert',
        { alert },
        nowIso
      );
    }
    await this.hub.emitSessionEvent(
      session.id,
      session.cohortId,
      'session.timer_tick',
      {
        actionType,
        actionsCompletedInStage: outcome.updatedSession.actionsCompletedInStage,
        progress,
      },
      nowIso
    );

    return { session: outcome.updatedSession, progress };
  }

  async injectFault(
    actor: AuthPrincipal,
    sessionId: string,
    faultInput: {
      code: string;
      description: string;
      environmentDelta?: Partial<EnvironmentTelemetry>;
      mitigatedByAction?: string;
    }
  ): Promise<{ session: TrainingSession; faultId: string }> {
    if (actor.role !== 'instructor' && actor.role !== 'admin') {
      throw new AppError(
        403,
        'FORBIDDEN',
        'Only instructors or admins can inject process faults into a live simulation.'
      );
    }

    const session = this.repo.getSessionById(sessionId);
    if (!session) throw new AppError(404, 'NOT_FOUND', `Session "${sessionId}" not found.`);

    const expectedVersion = session.version;
    const { updatedSession, fault } = injectSessionFault(session, faultInput, this.clock);

    runInTransaction(this.db, () => {
      this.repo.updateSessionOptimistic(updatedSession, expectedVersion);
      this.repo.insertAuditLog({
        id: `aud_${crypto.randomUUID().slice(0, 12)}`,
        actorUserId: actor.userId,
        actorRole: actor.role,
        action: 'FAULT_INJECTED',
        entityType: 'training_session',
        entityId: session.id,
        details: { fault },
        createdAt: fault.injectedAt,
      });
    });

    await this.hub.emitSessionEvent(
      session.id,
      session.cohortId,
      'session.fault_injected',
      { fault, environment: updatedSession.environment },
      fault.injectedAt
    );

    return { session: updatedSession, faultId: fault.id };
  }

  async transitionStage(
    actor: AuthPrincipal,
    sessionId: string,
    targetStage: BatchStage,
    options: { expectedVersion?: number; forceSkipChecks?: boolean } = {}
  ): Promise<{
    session: TrainingSession;
    progress: StageProgressSnapshot;
    mistakes: MistakeRecord[];
    evaluation: EvaluationReport | null;
  }> {
    const session = this.repo.getSessionById(sessionId);
    if (!session) throw new AppError(404, 'NOT_FOUND', `Session "${sessionId}" not found.`);
    this.assertCanMutateTraineeSession(actor, session);

    const versionToCheck = options.expectedVersion ?? session.version;
    if (versionToCheck !== session.version) {
      throw new AppError(
        409,
        'VERSION_CONFLICT',
        `Expected version ${versionToCheck} does not match current version ${session.version}.`
      );
    }

    const recipe = this.repo.getRecipeById(session.recipeId)!;
    const outcome = advanceBatchStage(session, recipe, targetStage, this.clock, {
      forceSkipChecks: options.forceSkipChecks,
    });
    const nowIso = outcome.updatedSession.updatedAt;

    let evaluation: EvaluationReport | null = null;

    runInTransaction(this.db, () => {
      this.repo.updateSessionOptimistic(outcome.updatedSession, versionToCheck);
      this.repo.insertSessionAction({
        id: `act_${crypto.randomUUID().slice(0, 12)}`,
        sessionId: session.id,
        stage: targetStage,
        actionType: `transition_to_${targetStage}`,
        actorUserId: actor.userId,
        payload: { fromStage: session.currentStage, toStage: targetStage },
        recordedAt: nowIso,
      });
      for (const m of outcome.newMistakes) {
        this.repo.insertMistake(m);
      }
      this.repo.insertAuditLog({
        id: `aud_${crypto.randomUUID().slice(0, 12)}`,
        actorUserId: actor.userId,
        actorRole: actor.role,
        action: 'STAGE_TRANSITION',
        entityType: 'training_session',
        entityId: session.id,
        details: {
          fromStage: session.currentStage,
          toStage: targetStage,
          mistakesDetected: outcome.newMistakes.map((m) => m.code),
        },
        createdAt: nowIso,
      });

      if (targetStage === 'COMPLETED' || targetStage === 'ABORTED') {
        const allMistakes = this.repo.listSessionMistakes(session.id);
        const lesson = session.lessonId ? this.repo.getLessonById(session.lessonId) : undefined;
        const passingScore = lesson?.passingScore ?? 75;
        evaluation = computeEvaluationReport(
          outcome.updatedSession,
          recipe,
          allMistakes,
          this.clock,
          passingScore
        );
        this.repo.insertEvaluation(evaluation);

        if (session.lessonId) {
          this.repo.upsertTraineeProgress({
            traineeId: session.traineeId,
            lessonId: session.lessonId,
            attempts: 1,
            bestScore: evaluation.finalScore,
            lastScore: evaluation.finalScore,
            completed: evaluation.passed,
            lastSessionId: session.id,
            updatedAt: nowIso,
          });
        }
      }
    });

    const progress = computeStageProgress(outcome.updatedSession, recipe, this.clock);
    await this.hub.emitSessionEvent(
      session.id,
      session.cohortId,
      'session.state_changed',
      {
        fromStage: session.currentStage,
        toStage: targetStage,
        version: outcome.updatedSession.version,
        progress,
      },
      nowIso
    );
    for (const m of outcome.newMistakes) {
      await this.hub.emitSessionEvent(
        session.id,
        session.cohortId,
        'session.mistake_detected',
        { mistake: m },
        nowIso
      );
    }
    if (evaluation) {
      await this.hub.emitSessionEvent(
        session.id,
        session.cohortId,
        'session.evaluated',
        { evaluation },
        nowIso
      );
    }

    return {
      session: outcome.updatedSession,
      progress,
      mistakes: outcome.newMistakes,
      evaluation,
    };
  }

  async checkAndEmitTimers(
    actor: AuthPrincipal,
    sessionId: string
  ): Promise<StageProgressSnapshot> {
    const session = this.repo.getSessionById(sessionId);
    if (!session) throw new AppError(404, 'NOT_FOUND', `Session "${sessionId}" not found.`);
    this.assertCanReadSession(actor, session);

    const recipe = this.repo.getRecipeById(session.recipeId)!;
    const progress = computeStageProgress(session, recipe, this.clock);

    if (progress.dueAlerts.length > 0 && session.currentStage !== 'COMPLETED' && session.currentStage !== 'ABORTED') {
      const nowIso = this.clock.toIso();
      const updatedSession: TrainingSession = {
        ...session,
        emittedAlerts: Array.from(
          new Set([...session.emittedAlerts, ...progress.dueAlerts.map((a) => a.id)])
        ),
        version: session.version + 1,
        updatedAt: nowIso,
      };
      this.repo.updateSessionOptimistic(updatedSession, session.version);
      for (const alert of progress.dueAlerts) {
        await this.hub.emitSessionEvent(
          session.id,
          session.cohortId,
          'session.intervention_alert',
          { alert, progress },
          nowIso
        );
      }
    }

    await this.hub.emitSessionEvent(
      session.id,
      session.cohortId,
      'session.timer_tick',
      { progress },
      this.clock.toIso()
    );

    return progress;
  }

  async overrideEvaluation(
    actor: AuthPrincipal,
    sessionId: string,
    overrideScore: number,
    notes: string
  ): Promise<EvaluationReport> {
    if (actor.role !== 'instructor' && actor.role !== 'admin') {
      throw new AppError(
        403,
        'FORBIDDEN',
        'Only instructors or admins can override session evaluation scores.'
      );
    }

    const session = this.repo.getSessionById(sessionId);
    if (!session) throw new AppError(404, 'NOT_FOUND', `Session "${sessionId}" not found.`);
    const existingEval = this.repo.getEvaluationBySessionId(sessionId);
    if (!existingEval) {
      throw new AppError(
        404,
        'NOT_FOUND',
        `Session "${sessionId}" does not have a completed evaluation yet.`
      );
    }

    const lesson = session.lessonId ? this.repo.getLessonById(session.lessonId) : undefined;
    const passingScore = lesson?.passingScore ?? 75;
    const updatedEval = applyInstructorOverride(
      existingEval,
      overrideScore,
      notes,
      actor.userId,
      this.clock,
      passingScore
    );

    runInTransaction(this.db, () => {
      this.repo.updateEvaluationOverride(updatedEval);
      if (session.lessonId) {
        this.repo.upsertTraineeProgress({
          traineeId: session.traineeId,
          lessonId: session.lessonId,
          attempts: 1,
          bestScore: updatedEval.finalScore,
          lastScore: updatedEval.finalScore,
          completed: updatedEval.passed,
          lastSessionId: session.id,
          updatedAt: updatedEval.updatedAt,
        });
      }
      this.repo.insertAuditLog({
        id: `aud_${crypto.randomUUID().slice(0, 12)}`,
        actorUserId: actor.userId,
        actorRole: actor.role,
        action: 'INSTRUCTOR_SCORE_OVERRIDE',
        entityType: 'evaluation',
        entityId: updatedEval.id,
        details: {
          sessionId,
          previousScore: existingEval.finalScore,
          overrideScore: updatedEval.finalScore,
          notes,
        },
        createdAt: updatedEval.updatedAt,
      });
    });

    await this.hub.emitSessionEvent(
      session.id,
      session.cohortId,
      'session.evaluated',
      { evaluation: updatedEval, overriddenBy: actor.displayName },
      updatedEval.updatedAt
    );

    return updatedEval;
  }
}
