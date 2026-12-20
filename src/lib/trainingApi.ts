export type BackendUserRole = 'trainee' | 'instructor' | 'admin';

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

export const PIPELINE_STAGES: Exclude<BatchStage, 'ABORTED'>[] = [
  'MISE_EN_PLACE',
  'MIXING_AUTOLYSE',
  'BULK_FERMENTATION',
  'DIVIDING_PRESHAPING',
  'PROOFING',
  'BAKING',
  'COOLING',
  'QUALITY_EVALUATION',
  'COMPLETED',
];

export const NEXT_STAGE_MAP: Partial<Record<BatchStage, BatchStage>> = {
  MISE_EN_PLACE: 'MIXING_AUTOLYSE',
  MIXING_AUTOLYSE: 'BULK_FERMENTATION',
  BULK_FERMENTATION: 'DIVIDING_PRESHAPING',
  DIVIDING_PRESHAPING: 'PROOFING',
  PROOFING: 'BAKING',
  BAKING: 'COOLING',
  COOLING: 'QUALITY_EVALUATION',
  QUALITY_EVALUATION: 'COMPLETED',
};

export type SessionMode = 'guided_practice' | 'exam_assessment' | 'fault_injection_lab';

export interface BackendPublicUser {
  id: string;
  email: string;
  displayName: string;
  role: BackendUserRole;
  createdAt?: string;
}

export interface FormulaIngredient {
  id: string;
  name: string;
  role: string;
  grams: number;
  unit: 'g' | 'ml' | 'pieces';
  displayAmount?: number;
  waterContentRatio: number;
  flourContentRatio: number;
  isCore?: boolean;
}

export interface IngredientSubstitutionRule {
  fromIngredientId: string;
  toIngredientName: string;
  toRole: string;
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
  category: string;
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
  role: string;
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
  starterActivity: number;
}

export interface MistakeRecord {
  id: string;
  sessionId: string;
  code: string;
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

export interface StageProgressSnapshot {
  stage: BatchStage;
  elapsedMinutes: number;
  effectiveMinutes: number;
  targetDurationMinutes: number;
  minDurationMinutes: number;
  maxDurationMinutes: number;
  remainingEffectiveMinutes: number;
  progressFraction: number;
  rateMultiplier: number;
  status: 'in_window' | 'early' | 'overdue';
  pendingRequiredActions: string[];
  dueAlerts: {
    id: string;
    actionType: string;
    message: string;
    severity: 'info' | 'warning' | 'critical';
  }[];
}

export interface EvaluationReport {
  id: string;
  sessionId: string;
  traineeId: string;
  recipeId: string;
  automatedScore: number;
  finalScore: number;
  passed: boolean;
  competencies: {
    scalingAndFormulation: number;
    thermalAndHydration: number;
    fermentationAndGluten: number;
    bakingAndCrust: number;
    sopDisciplineAndTiming: number;
  };
  mistakes: MistakeRecord[];
  recommendations: string[];
  recommendedLessonIds: string[];
  instructorOverrideScore: number | null;
  instructorNotes: string | null;
  overriddenByUserId: string | null;
  evaluatedAt: string;
  updatedAt: string;
}

export interface SessionDetailsResponse {
  session: TrainingSession;
  progress: StageProgressSnapshot;
  actions: SessionActionRecord[];
  mistakes: MistakeRecord[];
  evaluation: EvaluationReport | null;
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

export interface CurriculumModuleWithLessons {
  id: string;
  orderIndex: number;
  title: string;
  description: string;
  competencyArea: string;
  lessons: CurriculumLesson[];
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

export interface TraineeReadinessResponse {
  traineeId: string;
  totalLessons: number;
  completedLessons: number;
  readinessPct: number;
  readyForExam: boolean;
  progress: TraineeProgressRecord[];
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

export interface CohortStanding {
  traineeId: string;
  displayName: string;
  completedLessons: number;
  avgScore: number;
  sessionsCompleted: number;
}

export interface AuditLogEntry {
  id: string;
  actorUserId: string;
  actorRole: BackendUserRole;
  action: string;
  entityType: string;
  entityId: string;
  details: Record<string, unknown>;
  createdAt: string;
}

export interface RealtimeEventEnvelope {
  eventId: string;
  type:
    | 'session.subscribed'
    | 'session.state_changed'
    | 'session.timer_tick'
    | 'session.intervention_alert'
    | 'session.mistake_detected'
    | 'session.fault_injected'
    | 'session.evaluated'
    | 'cohort.instructor_note';
  sessionId?: string;
  cohortId?: string;
  timestamp: string;
  payload: Record<string, unknown>;
}

export interface ApiPaginationMeta {
  page?: number;
  pageSize?: number;
  total?: number;
  totalPages?: number;
  idempotentReplay?: boolean;
}

export class TrainingApiError extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly details?: unknown;

  constructor(status: number, code: string, message: string, details?: unknown) {
    super(message);
    this.name = 'TrainingApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

function generateIdempotencyKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `idem_${crypto.randomUUID()}`;
  }
  return `idem_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export type TokenProvider = () => Promise<string | null>;

export class TrainingApiClient {
  constructor(private readonly getToken: TokenProvider) {}

  private async request<T>(
    path: string,
    options: {
      method?: 'GET' | 'POST' | 'PATCH';
      body?: unknown;
      authRequired?: boolean;
      idempotent?: boolean;
    } = {}
  ): Promise<{ data: T; meta?: ApiPaginationMeta }> {
    const method = options.method ?? 'GET';
    const headers: Record<string, string> = {};

    if (options.body !== undefined) {
      headers['Content-Type'] = 'application/json';
    }
    if (options.idempotent) {
      headers['Idempotency-Key'] = generateIdempotencyKey();
    }

    if (options.authRequired !== false) {
      const token = await this.getToken();
      if (!token) {
        throw new TrainingApiError(401, 'UNAUTHORIZED', 'Authentication is required for the training lab.');
      }
      headers['Authorization'] = `Bearer ${token}`;
    }

    const res = await fetch(path, {
      method,
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    });

    const json = (await res.json().catch(() => null)) as
      | { ok: true; data: T; meta?: ApiPaginationMeta }
      | { ok: false; error: { code: string; message: string; details?: unknown } }
      | null;

    if (!res.ok || !json || json.ok === false) {
      const errObj = json && 'error' in json ? json.error : null;
      throw new TrainingApiError(
        res.status,
        errObj?.code ?? 'INTERNAL_ERROR',
        errObj?.message ?? `Request failed (${res.status})`,
        errObj?.details
      );
    }

    return { data: json.data, meta: json.meta };
  }

  async health() {
    const res = await this.request<{
      status: string;
      timestamp: string;
      services: Record<string, string>;
    }>('/api/v1/health', { authRequired: false });
    return res.data;
  }

  async register(input: { email: string; password: string; displayName: string }) {
    const res = await this.request<{ user: BackendPublicUser; accessToken: string }>(
      '/api/v1/auth/register',
      { method: 'POST', body: input, authRequired: false }
    );
    return res.data;
  }

  async login(input: { email: string; password: string }) {
    const res = await this.request<{ user: BackendPublicUser; accessToken: string }>(
      '/api/v1/auth/login',
      { method: 'POST', body: input, authRequired: false }
    );
    return res.data;
  }

  async bootstrapAdmin(input: {
    email: string;
    password: string;
    displayName: string;
    passcode?: string;
  }) {
    const res = await this.request<{ user: BackendPublicUser; accessToken: string }>(
      '/api/v1/auth/bootstrap-admin',
      { method: 'POST', body: input, authRequired: false }
    );
    return res.data;
  }

  async me() {
    const res = await this.request<{ user: BackendPublicUser }>('/api/v1/auth/me');
    return res.data.user;
  }

  async adminCreateUser(input: {
    email: string;
    password: string;
    displayName: string;
    role: BackendUserRole;
  }) {
    const res = await this.request<{ user: BackendPublicUser }>('/api/v1/admin/users', {
      method: 'POST',
      body: input,
    });
    return res.data.user;
  }

  async updateUserRole(userId: string, role: BackendUserRole) {
    const res = await this.request<{ user: BackendPublicUser }>(
      `/api/v1/admin/users/${encodeURIComponent(userId)}/role`,
      { method: 'PATCH', body: { role } }
    );
    return res.data.user;
  }

  async listRecipes(params: { category?: string; difficulty?: string; q?: string; page?: number; pageSize?: number } = {}) {
    const qs = new URLSearchParams();
    if (params.category) qs.set('category', params.category);
    if (params.difficulty) qs.set('difficulty', params.difficulty);
    if (params.q) qs.set('q', params.q);
    if (params.page) qs.set('page', String(params.page));
    if (params.pageSize) qs.set('pageSize', String(params.pageSize));
    const res = await this.request<RecipeFormula[]>(`/api/v1/recipes?${qs.toString()}`);
    return { items: res.data, meta: res.meta };
  }

  async getRecipe(recipeId: string) {
    const res = await this.request<RecipeFormula>(`/api/v1/recipes/${encodeURIComponent(recipeId)}`);
    return res.data;
  }

  async scaleRecipe(
    recipeId: string,
    body: {
      scaleFactor?: number;
      targetPortions?: number;
      targetTotalGrams?: number;
      substitutions?: Record<string, string>;
    }
  ) {
    const res = await this.request<ScaledBatchResult>(
      `/api/v1/recipes/${encodeURIComponent(recipeId)}/scale`,
      { method: 'POST', body }
    );
    return res.data;
  }

  async startSession(body: {
    recipeId: string;
    cohortId?: string | null;
    lessonId?: string | null;
    mode?: SessionMode;
    scaleFactor?: number;
    substitutions?: Record<string, string>;
    initialEnvironment?: Partial<EnvironmentTelemetry>;
  }) {
    const res = await this.request<{ session: TrainingSession; progress: StageProgressSnapshot }>(
      '/api/v1/sessions',
      { method: 'POST', body, idempotent: true }
    );
    return res.data;
  }

  async listSessions(params: { cohortId?: string; stage?: string; page?: number; pageSize?: number } = {}) {
    const qs = new URLSearchParams();
    if (params.cohortId) qs.set('cohortId', params.cohortId);
    if (params.stage) qs.set('stage', params.stage);
    if (params.page) qs.set('page', String(params.page));
    if (params.pageSize) qs.set('pageSize', String(params.pageSize));
    const res = await this.request<TrainingSession[]>(`/api/v1/sessions?${qs.toString()}`);
    return { items: res.data, meta: res.meta };
  }

  async getSession(sessionId: string) {
    const res = await this.request<SessionDetailsResponse>(
      `/api/v1/sessions/${encodeURIComponent(sessionId)}`
    );
    return res.data;
  }

  async submitScalingCheck(
    sessionId: string,
    body: {
      expectedVersion?: number;
      ingredients: { ingredientId: string; grams: number }[];
    }
  ) {
    const res = await this.request<{
      valid: boolean;
      discrepancies: { ingredientId: string; ingredientName: string; submittedGrams: number; expectedGrams: number; deltaPct: number }[];
      session: TrainingSession;
      mistake: MistakeRecord | null;
    }>(`/api/v1/sessions/${encodeURIComponent(sessionId)}/scaling-check`, {
      method: 'POST',
      body,
      idempotent: true,
    });
    return res.data;
  }

  async updateEnvironment(
    sessionId: string,
    body: Partial<EnvironmentTelemetry> & { expectedVersion?: number }
  ) {
    const res = await this.request<{
      session: TrainingSession;
      progress: StageProgressSnapshot;
      mistakes: MistakeRecord[];
    }>(`/api/v1/sessions/${encodeURIComponent(sessionId)}/environment`, {
      method: 'PATCH',
      body,
      idempotent: true,
    });
    return res.data;
  }

  async performAction(
    sessionId: string,
    body: {
      expectedVersion?: number;
      actionType: string;
      payload?: Record<string, unknown>;
    }
  ) {
    const res = await this.request<{
      session: TrainingSession;
      progress: StageProgressSnapshot;
    }>(`/api/v1/sessions/${encodeURIComponent(sessionId)}/actions`, {
      method: 'POST',
      body,
      idempotent: true,
    });
    return res.data;
  }

  async transitionStage(
    sessionId: string,
    body: {
      expectedVersion?: number;
      targetStage: BatchStage;
      forceSkipChecks?: boolean;
    }
  ) {
    const res = await this.request<{
      session: TrainingSession;
      progress: StageProgressSnapshot;
      mistakes: MistakeRecord[];
      evaluation: EvaluationReport | null;
    }>(`/api/v1/sessions/${encodeURIComponent(sessionId)}/transition`, {
      method: 'POST',
      body,
      idempotent: true,
    });
    return res.data;
  }

  async tickTimers(sessionId: string) {
    const res = await this.request<{ progress: StageProgressSnapshot }>(
      `/api/v1/sessions/${encodeURIComponent(sessionId)}/timers/tick`,
      { method: 'POST', body: {} }
    );
    return res.data.progress;
  }

  async injectFault(
    sessionId: string,
    body: {
      code: string;
      description: string;
      environmentDelta?: Partial<EnvironmentTelemetry>;
      mitigatedByAction?: string;
    }
  ) {
    const res = await this.request<{ session: TrainingSession; faultId: string }>(
      `/api/v1/sessions/${encodeURIComponent(sessionId)}/faults`,
      { method: 'POST', body, idempotent: true }
    );
    return res.data;
  }

  async overrideEvaluation(
    sessionId: string,
    body: { overrideScore: number; notes: string }
  ) {
    const res = await this.request<{ evaluation: EvaluationReport }>(
      `/api/v1/sessions/${encodeURIComponent(sessionId)}/evaluation/override`,
      { method: 'PATCH', body }
    );
    return res.data.evaluation;
  }

  async getCurriculum() {
    const res = await this.request<{ modules: CurriculumModuleWithLessons[] }>('/api/v1/curriculum');
    return res.data.modules;
  }

  async getMyProgress() {
    const res = await this.request<TraineeReadinessResponse>('/api/v1/progress/me');
    return res.data;
  }

  async listCohorts() {
    const res = await this.request<{ cohorts: Cohort[] }>('/api/v1/cohorts');
    return res.data.cohorts;
  }

  async createCohort(body: {
    name: string;
    code: string;
    startDate: string;
    endDate: string;
  }) {
    const res = await this.request<{ cohort: Cohort }>('/api/v1/cohorts', {
      method: 'POST',
      body,
    });
    return res.data.cohort;
  }

  async enrollTrainee(cohortId: string, traineeId: string) {
    const res = await this.request<{ enrolled: boolean }>(
      `/api/v1/cohorts/${encodeURIComponent(cohortId)}/enroll`,
      { method: 'POST', body: { traineeId } }
    );
    return res.data;
  }

  async getCohortLeaderboard(cohortId: string) {
    const res = await this.request<{ cohort: Cohort; standings: CohortStanding[] }>(
      `/api/v1/cohorts/${encodeURIComponent(cohortId)}/leaderboard`
    );
    return res.data;
  }

  async listAuditLogs(params: { page?: number; pageSize?: number; entityType?: string } = {}) {
    const qs = new URLSearchParams();
    if (params.page) qs.set('page', String(params.page));
    if (params.pageSize) qs.set('pageSize', String(params.pageSize));
    if (params.entityType) qs.set('entityType', params.entityType);
    const res = await this.request<AuditLogEntry[]>(`/api/v1/audit-logs?${qs.toString()}`);
    return { items: res.data, meta: res.meta };
  }

  /**
   * Opens a resilient WebSocket connection to /ws/training with exponential-backoff
   * reconnect and eventId deduplication. Returns a cleanup disconnect function.
   */
  connectSessionWebSocket(
    sessionId: string,
    handlers: {
      onEvent: (evt: RealtimeEventEnvelope) => void;
      onStatusChange?: (status: 'connecting' | 'connected' | 'reconnecting' | 'disconnected') => void;
    }
  ): () => void {
    let closedByCaller = false;
    let ws: WebSocket | null = null;
    let reconnectAttempt = 0;
    let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
    let pingTimer: ReturnType<typeof setInterval> | null = null;
    const seenIds = new Set<string>();

    const cleanupTimers = () => {
      if (reconnectTimer) {
        clearTimeout(reconnectTimer);
        reconnectTimer = null;
      }
      if (pingTimer) {
        clearInterval(pingTimer);
        pingTimer = null;
      }
    };

    const connect = async () => {
      if (closedByCaller) return;
      handlers.onStatusChange?.(reconnectAttempt === 0 ? 'connecting' : 'reconnecting');

      const token = await this.getToken();
      if (!token || closedByCaller) {
        handlers.onStatusChange?.('disconnected');
        return;
      }

      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const url = `${protocol}//${window.location.host}/ws/training?token=${encodeURIComponent(token)}&sessionId=${encodeURIComponent(sessionId)}`;

      try {
        ws = new WebSocket(url);
      } catch {
        scheduleReconnect();
        return;
      }

      ws.onopen = () => {
        if (closedByCaller) {
          ws?.close();
          return;
        }
        reconnectAttempt = 0;
        handlers.onStatusChange?.('connected');
        pingTimer = setInterval(() => {
          if (ws && ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify({ type: 'ping' }));
          }
        }, 25000);
      };

      ws.onmessage = (message) => {
        try {
          const parsed = JSON.parse(String(message.data)) as RealtimeEventEnvelope | { type: 'pong' };
          if (!parsed || !('type' in parsed) || parsed.type === 'pong') return;
          const evt = parsed as RealtimeEventEnvelope;
          if (evt.eventId) {
            if (seenIds.has(evt.eventId)) return;
            seenIds.add(evt.eventId);
            if (seenIds.size > 400) {
              const first = seenIds.values().next().value;
              if (first) seenIds.delete(first);
            }
          }
          handlers.onEvent(evt);
        } catch {
          // Ignore malformed frame
        }
      };

      ws.onclose = () => {
        cleanupTimers();
        if (!closedByCaller) {
          scheduleReconnect();
        } else {
          handlers.onStatusChange?.('disconnected');
        }
      };

      ws.onerror = () => {
        // Error handler delegates reconnect to onclose
      };
    };

    const scheduleReconnect = () => {
      if (closedByCaller) return;
      reconnectAttempt += 1;
      const delayMs = Math.min(15000, 1000 * Math.pow(2, Math.min(4, reconnectAttempt - 1)));
      handlers.onStatusChange?.('reconnecting');
      reconnectTimer = setTimeout(() => {
        void connect();
      }, delayMs);
    };

    void connect();

    return () => {
      closedByCaller = true;
      cleanupTimers();
      if (ws) {
        try {
          ws.close();
        } catch {
          // ignore
        }
        ws = null;
      }
      handlers.onStatusChange?.('disconnected');
    };
  }
}
