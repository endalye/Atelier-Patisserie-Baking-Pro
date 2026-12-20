export type UserRole = 'trainee' | 'instructor' | 'admin';

export type BatchStage =
  | 'MISE_EN_PLACE'
  | 'MIXING_AUTOLYSE'
  | 'BULK_FERMENTATION'
  | 'DIVIDING_PRESHAPING'
  | 'PROOFING'
  | 'BAKING'
  | 'COOLING'
  | 'QUALITY_EVALUATION'
  | 'COMPLETED'
  | 'ABORTED';

export const TERMINAL_STAGES: ReadonlySet<BatchStage> = new Set(['COMPLETED', 'ABORTED']);

export type SessionMode = 'guided_practice' | 'exam_assessment' | 'fault_injection_lab';

export type IngredientRole =
  | 'flour'
  | 'water'
  | 'milk'
  | 'egg'
  | 'yeast_fresh'
  | 'yeast_instant'
  | 'levain'
  | 'butter'
  | 'sugar'
  | 'salt'
  | 'enrichment'
  | 'inclusion';

export type IngredientUnit = 'g' | 'ml' | 'pieces';

export interface FormulaIngredient {
  id: string;
  name: string;
  role: IngredientRole;
  grams: number;
  unit: IngredientUnit;
  displayAmount?: number;
  /** Fraction of weight contributing to free water for hydration calculations (0..1) */
  waterContentRatio: number;
  /** Fraction of weight contributing to total flour weight (e.g. 1 for flour, 0.5 for 100%-hydration levain) */
  flourContentRatio: number;
  isCore?: boolean;
}

export interface IngredientSubstitutionRule {
  fromIngredientId: string;
  toIngredientName: string;
  toRole: IngredientRole;
  weightMultiplier: number;
  waterContentRatio: number;
  flourContentRatio: number;
  note: string;
}

export interface StageTargetSpec {
  stage: Exclude<BatchStage, 'COMPLETED' | 'ABORTED'>;
  targetDurationMinutes: number;
  minDurationMinutes: number;
  maxDurationMinutes: number;
  targetAmbientTempC: number;
  targetDoughTempC?: number;
  targetHumidityPct?: number;
  targetOvenDeckTempC?: number;
  requiredActions: string[];
  interventionCheckpoints: {
    id: string;
    atFraction: number;
    actionType: string;
    message: string;
    severity: 'info' | 'warning' | 'critical';
  }[];
  sopSummary: string;
}

export interface RecipeFormula {
  id: string;
  slug: string;
  title: string;
  category: 'Breads & Viennoiserie' | 'Pastries & Laminated Doughs' | 'Cakes & Tortes' | 'Choux & Confections';
  difficulty: 'foundational' | 'intermediate' | 'master';
  baseBatchGrams: number;
  basePortions: number;
  portionName: string;
  targetHydrationPct: number;
  targetDesiredDoughTempC: number;
  targetOvenTempC: number;
  ingredients: FormulaIngredient[];
  substitutions: IngredientSubstitutionRule[];
  stageSpecs: StageTargetSpec[];
  createdAt: string;
  updatedAt: string;
}

export interface ScaledIngredientLine {
  ingredientId: string;
  name: string;
  role: IngredientRole;
  baseGrams: number;
  scaledGrams: number;
  bakersPct: number;
  waterGrams: number;
  flourGrams: number;
  substitutedFrom?: string;
  substitutionNote?: string;
}

export interface ScaledBatchResult {
  recipeId: string;
  recipeTitle: string;
  scaleFactor: number;
  targetPortions: number;
  totalFlourGrams: number;
  totalWaterEquivalentGrams: number;
  totalBatchGrams: number;
  hydrationPct: number;
  ingredients: ScaledIngredientLine[];
  appliedSubstitutions: string[];
  warnings: string[];
}

export interface EnvironmentTelemetry {
  ambientTempC: number;
  doughTempC: number;
  humidityPct: number;
  ovenDeckTempC: number;
  /** 1.0 = healthy active starter; < 0.7 = sluggish; > 1.3 = over-active */
  starterActivity: number;
}

export interface MistakeRecord {
  id: string;
  sessionId: string;
  code:
    | 'SCALING_ERROR'
    | 'WRONG_DOUGH_TEMP'
    | 'SKIPPED_FOLD'
    | 'UNDER_FERMENTED'
    | 'OVER_FERMENTED'
    | 'UNDER_PROOFED'
    | 'OVER_PROOFED'
    | 'WRONG_OVEN_TEMP'
    | 'UNDER_BAKED'
    | 'OVER_BAKED'
    | 'PREMATURE_SLICE'
    | 'LOW_HUMIDITY_SKINNING'
    | 'INJECTED_FAULT_UNMITIGATED'
    | 'INVALID_SEQUENCE';
  stage: BatchStage;
  severity: 'minor' | 'major' | 'critical';
  pointsDeducted: number;
  summary: string;
  remediation: string;
  lessonId?: string;
  injected: boolean;
  detectedAt: string;
}

export interface SessionActionRecord {
  id: string;
  sessionId: string;
  stage: BatchStage;
  actionType: string;
  actorUserId: string;
  payload: Record<string, unknown>;
  recordedAt: string;
}

export interface InjectedFault {
  id: string;
  code: string;
  stage: BatchStage;
  description: string;
  environmentDelta?: Partial<EnvironmentTelemetry>;
  mitigatedByAction?: string;
  mitigated: boolean;
  injectedAt: string;
}

export interface TrainingSession {
  id: string;
  traineeId: string;
  cohortId: string | null;
  recipeId: string;
  lessonId: string | null;
  mode: SessionMode;
  scaleFactor: number;
  appliedSubstitutions: Record<string, string>;
  currentStage: BatchStage;
  stageStartedAt: string;
  startedAt: string;
  completedAt: string | null;
  environment: EnvironmentTelemetry;
  actionsCompletedInStage: string[];
  emittedAlerts: string[];
  injectedFaults: InjectedFault[];
  scalingVerified: boolean;
  version: number;
  updatedAt: string;
}

export interface CompetencyBreakdown {
  scalingAndFormulation: number;
  thermalAndHydration: number;
  fermentationAndGluten: number;
  bakingAndCrust: number;
  sopDisciplineAndTiming: number;
}

export interface EvaluationReport {
  id: string;
  sessionId: string;
  traineeId: string;
  recipeId: string;
  automatedScore: number;
  finalScore: number;
  passed: boolean;
  competencies: CompetencyBreakdown;
  mistakes: MistakeRecord[];
  recommendations: string[];
  recommendedLessonIds: string[];
  instructorOverrideScore: number | null;
  instructorNotes: string | null;
  overriddenByUserId: string | null;
  evaluatedAt: string;
  updatedAt: string;
}

export interface UserRecord {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  firebaseUid: string | null;
  passwordHash: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface PublicUser {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  createdAt: string;
}

export interface Cohort {
  id: string;
  name: string;
  code: string;
  instructorId: string;
  startDate: string;
  endDate: string;
  createdAt: string;
}

export interface CurriculumModule {
  id: string;
  orderIndex: number;
  title: string;
  description: string;
  competencyArea: string;
}

export interface CurriculumLesson {
  id: string;
  moduleId: string;
  orderIndex: number;
  title: string;
  summary: string;
  recipeId: string | null;
  passingScore: number;
  estimatedMinutes: number;
}

export interface TraineeProgressRecord {
  traineeId: string;
  lessonId: string;
  attempts: number;
  bestScore: number;
  lastScore: number;
  completed: boolean;
  lastSessionId: string;
  updatedAt: string;
}

export interface AuditLogEntry {
  id: string;
  actorUserId: string;
  actorRole: UserRole;
  action: string;
  entityType: string;
  entityId: string;
  details: Record<string, unknown>;
  createdAt: string;
}

export type RealtimeEventType =
  | 'session.subscribed'
  | 'session.state_changed'
  | 'session.timer_tick'
  | 'session.intervention_alert'
  | 'session.mistake_detected'
  | 'session.fault_injected'
  | 'session.evaluated'
  | 'cohort.instructor_note';

export interface RealtimeEventEnvelope<T = Record<string, unknown>> {
  eventId: string;
  type: RealtimeEventType;
  sessionId?: string;
  cohortId?: string;
  timestamp: string;
  payload: T;
}

export interface ApiSuccessEnvelope<T> {
  ok: true;
  data: T;
  meta?: {
    page?: number;
    pageSize?: number;
    total?: number;
    totalPages?: number;
    idempotentReplay?: boolean;
  };
}

export interface ApiErrorEnvelope {
  ok: false;
  error: {
    code: ErrorCode;
    message: string;
    details?: unknown;
  };
}

export type ErrorCode =
  | 'VALIDATION_ERROR'
  | 'UNAUTHORIZED'
  | 'FORBIDDEN'
  | 'NOT_FOUND'
  | 'CONFLICT'
  | 'VERSION_CONFLICT'
  | 'IDEMPOTENCY_CONFLICT'
  | 'INVALID_STAGE_TRANSITION'
  | 'SESSION_TERMINAL'
  | 'INTERNAL_ERROR';

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: ErrorCode;
  public readonly details?: unknown;

  constructor(statusCode: number, code: ErrorCode, message: string, details?: unknown) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}
