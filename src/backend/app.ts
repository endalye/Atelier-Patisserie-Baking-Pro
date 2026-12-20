import Fastify, { FastifyInstance } from 'fastify';
import { DatabaseSync } from 'node:sqlite';
import { AuthService } from './auth/authService.ts';
import { createSqliteDatabase } from './db/sqlite.ts';
import { Clock, SystemClock } from './domain/clock.ts';
import { InMemoryRedisBroker, TrainingRealtimeHub } from './realtime/broker.ts';
import { BakeryRepository } from './repositories/bakeryRepository.ts';
import { seedBakeryDatabase } from './seed/seedData.ts';
import { CurriculumService } from './services/curriculumService.ts';
import { RecipeService } from './services/recipeService.ts';
import { SimulationService } from './services/simulationService.ts';
import { fastifyErrorHandler } from './transport/errorHandler.ts';
import { registerBakeryRoutes } from './transport/routes.ts';

export interface BackendAppOptions {
  dbPath?: string;
  clock?: Clock;
  autoSeed?: boolean;
}

export interface BackendAppContext {
  fastify: FastifyInstance;
  db: DatabaseSync;
  repo: BakeryRepository;
  broker: InMemoryRedisBroker;
  hub: TrainingRealtimeHub;
  authService: AuthService;
  recipeService: RecipeService;
  simulationService: SimulationService;
  curriculumService: CurriculumService;
  clock: Clock;
  close: () => Promise<void>;
}

export async function createBackendApp(
  options: BackendAppOptions = {}
): Promise<BackendAppContext> {
  const clock = options.clock ?? new SystemClock();
  const dbPath =
    options.dbPath ?? process.env['BAKERY_DB_PATH'] ?? './data/bakery_training.sqlite';
  const db = createSqliteDatabase(dbPath);
  const repo = new BakeryRepository(db);
  const broker = new InMemoryRedisBroker();
  const hub = new TrainingRealtimeHub(broker);

  const authService = new AuthService(repo, clock);
  const recipeService = new RecipeService(repo, clock);
  const simulationService = new SimulationService(db, repo, hub, clock);
  const curriculumService = new CurriculumService(repo, clock);

  if (options.autoSeed !== false) {
    seedBakeryDatabase(repo, clock);
  }

  const fastify = Fastify({ logger: false });
  fastify.setErrorHandler(fastifyErrorHandler);

  registerBakeryRoutes(fastify, {
    repo,
    authService,
    recipeService,
    simulationService,
    curriculumService,
    hub,
    clock,
  });

  await fastify.ready();

  return {
    fastify,
    db,
    repo,
    broker,
    hub,
    authService,
    recipeService,
    simulationService,
    curriculumService,
    clock,
    close: async () => {
      await hub.close();
      await fastify.close();
      db.close();
    },
  };
}
