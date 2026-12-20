import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().email().max(254),
  password: z.string().min(8).max(128),
  displayName: z.string().min(1).max(100),
});

export const bootstrapAdminSchema = z.object({
  email: z.string().email().max(254),
  password: z.string().min(8).max(128),
  displayName: z.string().min(1).max(100),
  passcode: z.string().max(128).optional(),
});

export const loginSchema = z.object({
  email: z.string().email().max(254),
  password: z.string().min(1).max(128),
});

export const adminCreateUserSchema = z.object({
  email: z.string().email().max(254),
  password: z.string().min(8).max(128),
  displayName: z.string().min(1).max(100),
  role: z.enum(['trainee', 'instructor', 'admin']),
});

export const updateRoleSchema = z.object({
  role: z.enum(['trainee', 'instructor', 'admin']),
});

export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

export const listRecipesQuerySchema = paginationQuerySchema.extend({
  category: z.string().max(80).optional(),
  difficulty: z.enum(['foundational', 'intermediate', 'master']).optional(),
  q: z.string().max(120).optional(),
});

export const scaleRecipeSchema = z
  .object({
    scaleFactor: z.number().min(0.25).max(50).optional(),
    targetPortions: z.number().int().min(1).max(5000).optional(),
    targetTotalGrams: z.number().min(50).max(500000).optional(),
    substitutions: z.record(z.string().min(1), z.string().min(1)).optional(),
  })
  .refine(
    (d) =>
      [d.scaleFactor, d.targetPortions, d.targetTotalGrams].filter(
        (v) => v !== undefined
      ).length <= 1,
    {
      message:
        'Provide at most one of scaleFactor, targetPortions, or targetTotalGrams.',
    }
  );

export const startSessionSchema = z.object({
  recipeId: z.string().min(1).max(80),
  cohortId: z.string().min(1).max(80).nullable().optional(),
  lessonId: z.string().min(1).max(80).nullable().optional(),
  mode: z
    .enum(['guided_practice', 'exam_assessment', 'fault_injection_lab'])
    .default('guided_practice'),
  scaleFactor: z.number().min(0.25).max(50).default(1),
  substitutions: z.record(z.string().min(1), z.string().min(1)).optional(),
  initialEnvironment: z
    .object({
      ambientTempC: z.number().min(-10).max(45).optional(),
      doughTempC: z.number().min(0).max(45).optional(),
      humidityPct: z.number().min(10).max(100).optional(),
      ovenDeckTempC: z.number().min(50).max(400).optional(),
      starterActivity: z.number().min(0.2).max(2.0).optional(),
    })
    .optional(),
});

export const listSessionsQuerySchema = paginationQuerySchema.extend({
  traineeId: z.string().max(80).optional(),
  cohortId: z.string().max(80).optional(),
  stage: z.string().max(40).optional(),
});

export const verifyScalingSchema = z.object({
  expectedVersion: z.number().int().min(1).optional(),
  ingredients: z
    .array(
      z.object({
        ingredientId: z.string().min(1).max(80),
        grams: z.number().min(0).max(500000),
      })
    )
    .min(1)
    .max(50),
});

export const updateEnvironmentSchema = z.object({
  expectedVersion: z.number().int().min(1).optional(),
  ambientTempC: z.number().min(-10).max(45).optional(),
  doughTempC: z.number().min(0).max(45).optional(),
  humidityPct: z.number().min(10).max(100).optional(),
  ovenDeckTempC: z.number().min(50).max(400).optional(),
  starterActivity: z.number().min(0.2).max(2.0).optional(),
});

export const sessionActionSchema = z.object({
  expectedVersion: z.number().int().min(1).optional(),
  actionType: z.string().min(1).max(60),
  payload: z.record(z.string(), z.unknown()).optional(),
});

export const transitionStageSchema = z.object({
  expectedVersion: z.number().int().min(1).optional(),
  targetStage: z.enum([
    'MISE_EN_PLACE',
    'MIXING_AUTOLYSE',
    'BULK_FERMENTATION',
    'DIVIDING_PRESHAPING',
    'PROOFING',
    'BAKING',
    'COOLING',
    'QUALITY_EVALUATION',
    'COMPLETED',
    'ABORTED',
  ]),
  forceSkipChecks: z.boolean().optional(),
});

export const injectFaultSchema = z.object({
  code: z.string().min(1).max(60),
  description: z.string().min(1).max(400),
  environmentDelta: z
    .object({
      ambientTempC: z.number().min(-25).max(25).optional(),
      doughTempC: z.number().min(-20).max(20).optional(),
      humidityPct: z.number().min(-60).max(60).optional(),
      ovenDeckTempC: z.number().min(-100).max(100).optional(),
      starterActivity: z.number().min(-1).max(1).optional(),
    })
    .optional(),
  mitigatedByAction: z.string().min(1).max(60).optional(),
});

export const overrideEvaluationSchema = z.object({
  overrideScore: z.number().int().min(0).max(100),
  notes: z.string().min(1).max(600),
});

export const createCohortSchema = z.object({
  name: z.string().min(2).max(120),
  code: z.string().min(2).max(30),
  instructorId: z.string().max(80).optional(),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

export const enrollTraineeSchema = z.object({
  traineeId: z.string().min(1).max(80),
});

export const auditQuerySchema = paginationQuerySchema.extend({
  entityType: z.string().max(60).optional(),
  entityId: z.string().max(80).optional(),
});
