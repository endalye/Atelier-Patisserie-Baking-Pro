import { DatabaseSync } from 'node:sqlite';
import {
  AppError,
  AuditLogEntry,
  BatchStage,
  Cohort,
  CurriculumLesson,
  CurriculumModule,
  EvaluationReport,
  MistakeRecord,
  PublicUser,
  RecipeFormula,
  SessionActionRecord,
  TraineeProgressRecord,
  TrainingSession,
  UserRecord,
  UserRole,
} from '../types/domain.ts';

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface IdempotencyRecord {
  key: string;
  actorUserId: string;
  method: string;
  path: string;
  requestHash: string;
  statusCode: number;
  responseJson: string;
  createdAt: string;
  expiresAt: string;
}

function toPublicUser(row: UserRecord): PublicUser {
  return {
    id: row.id,
    email: row.email,
    displayName: row.displayName,
    role: row.role,
    createdAt: row.createdAt,
  };
}

function mapUserRow(r: Record<string, unknown>): UserRecord {
  return {
    id: String(r.id),
    email: String(r.email),
    displayName: String(r.display_name),
    role: String(r.role) as UserRole,
    firebaseUid: r.firebase_uid ? String(r.firebase_uid) : null,
    passwordHash: r.password_hash ? String(r.password_hash) : null,
    createdAt: String(r.created_at),
    updatedAt: String(r.updated_at),
  };
}

function mapRecipeRow(r: Record<string, unknown>): RecipeFormula {
  return {
    id: String(r.id),
    slug: String(r.slug),
    title: String(r.title),
    category: String(r.category) as RecipeFormula['category'],
    difficulty: String(r.difficulty) as RecipeFormula['difficulty'],
    baseBatchGrams: Number(r.base_batch_grams),
    basePortions: Number(r.base_portions),
    portionName: String(r.portion_name),
    targetHydrationPct: Number(r.target_hydration_pct),
    targetDesiredDoughTempC: Number(r.target_ddt_c),
    targetOvenTempC: Number(r.target_oven_temp_c),
    ingredients: JSON.parse(String(r.ingredients_json)),
    substitutions: JSON.parse(String(r.substitutions_json)),
    stageSpecs: JSON.parse(String(r.stage_specs_json)),
    createdAt: String(r.created_at),
    updatedAt: String(r.updated_at),
  };
}

function mapSessionRow(r: Record<string, unknown>): TrainingSession {
  return {
    id: String(r.id),
    traineeId: String(r.trainee_id),
    cohortId: r.cohort_id ? String(r.cohort_id) : null,
    recipeId: String(r.recipe_id),
    lessonId: r.lesson_id ? String(r.lesson_id) : null,
    mode: String(r.mode) as TrainingSession['mode'],
    scaleFactor: Number(r.scale_factor),
    appliedSubstitutions: JSON.parse(String(r.applied_substitutions_json)),
    currentStage: String(r.current_stage) as BatchStage,
    stageStartedAt: String(r.stage_started_at),
    startedAt: String(r.started_at),
    completedAt: r.completed_at ? String(r.completed_at) : null,
    environment: JSON.parse(String(r.environment_json)),
    actionsCompletedInStage: JSON.parse(String(r.actions_completed_json)),
    emittedAlerts: JSON.parse(String(r.emitted_alerts_json)),
    injectedFaults: JSON.parse(String(r.injected_faults_json)),
    scalingVerified: Boolean(Number(r.scaling_verified)),
    version: Number(r.version),
    updatedAt: String(r.updated_at),
  };
}

function mapMistakeRow(r: Record<string, unknown>): MistakeRecord {
  return {
    id: String(r.id),
    sessionId: String(r.session_id),
    code: String(r.code) as MistakeRecord['code'],
    stage: String(r.stage) as BatchStage,
    severity: String(r.severity) as MistakeRecord['severity'],
    pointsDeducted: Number(r.points_deducted),
    summary: String(r.summary),
    remediation: String(r.remediation),
    lessonId: r.lesson_id ? String(r.lesson_id) : undefined,
    injected: Boolean(Number(r.injected)),
    detectedAt: String(r.detected_at),
  };
}

export class BakeryRepository {
  constructor(private readonly db: DatabaseSync) {}

  // === USERS ===
  createUser(user: UserRecord): PublicUser {
    this.db
      .prepare(
        `INSERT INTO users (id, email, display_name, role, firebase_uid, password_hash, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        user.id,
        user.email.toLowerCase(),
        user.displayName,
        user.role,
        user.firebaseUid,
        user.passwordHash,
        user.createdAt,
        user.updatedAt
      );
    return toPublicUser(user);
  }

  upsertUser(user: UserRecord): PublicUser {
    this.db
      .prepare(
        `INSERT INTO users (id, email, display_name, role, firebase_uid, password_hash, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET
           display_name = excluded.display_name,
           role = excluded.role,
           firebase_uid = excluded.firebase_uid,
           updated_at = excluded.updated_at`
      )
      .run(
        user.id,
        user.email.toLowerCase(),
        user.displayName,
        user.role,
        user.firebaseUid,
        user.passwordHash,
        user.createdAt,
        user.updatedAt
      );
    return toPublicUser(user);
  }

  getUserById(id: string): UserRecord | undefined {
    const row = this.db.prepare('SELECT * FROM users WHERE id = ?').get(id) as
      | Record<string, unknown>
      | undefined;
    return row ? mapUserRow(row) : undefined;
  }

  getUserByEmail(email: string): UserRecord | undefined {
    const row = this.db
      .prepare('SELECT * FROM users WHERE email = ?')
      .get(email.toLowerCase()) as Record<string, unknown> | undefined;
    return row ? mapUserRow(row) : undefined;
  }

  getUserByFirebaseUid(firebaseUid: string): UserRecord | undefined {
    const row = this.db
      .prepare('SELECT * FROM users WHERE firebase_uid = ?')
      .get(firebaseUid) as Record<string, unknown> | undefined;
    return row ? mapUserRow(row) : undefined;
  }

  hasAnyAdmin(): boolean {
    const row = this.db
      .prepare("SELECT COUNT(*) AS cnt FROM users WHERE role = 'admin'")
      .get() as { cnt: number };
    return Number(row.cnt) > 0;
  }

  updateUserRole(userId: string, role: UserRole, updatedAt: string): PublicUser {
    const info = this.db
      .prepare('UPDATE users SET role = ?, updated_at = ? WHERE id = ?')
      .run(role, updatedAt, userId);
    if (info.changes === 0) {
      throw new AppError(404, 'NOT_FOUND', `User ${userId} not found.`);
    }
    const updated = this.getUserById(userId)!;
    return toPublicUser(updated);
  }

  listUsers(role?: UserRole): PublicUser[] {
    const rows = role
      ? (this.db
          .prepare('SELECT * FROM users WHERE role = ? ORDER BY created_at DESC')
          .all(role) as Record<string, unknown>[])
      : (this.db
          .prepare('SELECT * FROM users ORDER BY created_at DESC')
          .all() as Record<string, unknown>[]);
    return rows.map((r) => toPublicUser(mapUserRow(r)));
  }

  // === COHORTS ===
  upsertCohort(cohort: Cohort): Cohort {
    this.db
      .prepare(
        `INSERT INTO cohorts (id, name, code, instructor_id, start_date, end_date, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET
           name = excluded.name,
           instructor_id = excluded.instructor_id,
           start_date = excluded.start_date,
           end_date = excluded.end_date`
      )
      .run(
        cohort.id,
        cohort.name,
        cohort.code,
        cohort.instructorId,
        cohort.startDate,
        cohort.endDate,
        cohort.createdAt
      );
    return cohort;
  }

  getCohortById(id: string): Cohort | undefined {
    const r = this.db.prepare('SELECT * FROM cohorts WHERE id = ?').get(id) as
      | Record<string, unknown>
      | undefined;
    if (!r) return undefined;
    return {
      id: String(r.id),
      name: String(r.name),
      code: String(r.code),
      instructorId: String(r.instructor_id),
      startDate: String(r.start_date),
      endDate: String(r.end_date),
      createdAt: String(r.created_at),
    };
  }

  listCohorts(): Cohort[] {
    const rows = this.db
      .prepare('SELECT * FROM cohorts ORDER BY start_date DESC')
      .all() as Record<string, unknown>[];
    return rows.map((r) => ({
      id: String(r.id),
      name: String(r.name),
      code: String(r.code),
      instructorId: String(r.instructor_id),
      startDate: String(r.start_date),
      endDate: String(r.end_date),
      createdAt: String(r.created_at),
    }));
  }

  enrollTrainee(cohortId: string, traineeId: string, enrolledAt: string): void {
    this.db
      .prepare(
        `INSERT OR IGNORE INTO cohort_enrollments (cohort_id, trainee_id, enrolled_at)
         VALUES (?, ?, ?)`
      )
      .run(cohortId, traineeId, enrolledAt);
  }

  isUserInCohort(cohortId: string, userId: string): boolean {
    const row = this.db
      .prepare(
        `SELECT 1 FROM cohorts c
         LEFT JOIN cohort_enrollments ce ON ce.cohort_id = c.id AND ce.trainee_id = ?
         WHERE c.id = ? AND (c.instructor_id = ? OR ce.trainee_id IS NOT NULL)`
      )
      .get(userId, cohortId, userId);
    return Boolean(row);
  }

  getCohortLeaderboard(cohortId: string): {
    traineeId: string;
    displayName: string;
    sessionsCompleted: number;
    avgScore: number;
    lessonsCompleted: number;
  }[] {
    const rows = this.db
      .prepare(
        `SELECT
           u.id AS trainee_id,
           u.display_name AS display_name,
           COUNT(DISTINCT e.id) AS sessions_completed,
           COALESCE(ROUND(AVG(e.final_score), 1), 0) AS avg_score,
           COALESCE((SELECT COUNT(*) FROM trainee_progress tp WHERE tp.trainee_id = u.id AND tp.completed = 1), 0) AS lessons_completed
         FROM cohort_enrollments ce
         JOIN users u ON u.id = ce.trainee_id
         LEFT JOIN training_sessions ts ON ts.trainee_id = u.id AND ts.cohort_id = ce.cohort_id
         LEFT JOIN evaluations e ON e.session_id = ts.id
         WHERE ce.cohort_id = ?
         GROUP BY u.id, u.display_name
         ORDER BY avg_score DESC, lessons_completed DESC, u.display_name ASC`
      )
      .all(cohortId) as Record<string, unknown>[];

    return rows.map((r) => ({
      traineeId: String(r.trainee_id),
      displayName: String(r.display_name),
      sessionsCompleted: Number(r.sessions_completed),
      avgScore: Number(r.avg_score),
      lessonsCompleted: Number(r.lessons_completed),
    }));
  }

  // === CURRICULUM ===
  upsertModule(mod: CurriculumModule): void {
    this.db
      .prepare(
        `INSERT INTO curriculum_modules (id, order_index, title, description, competency_area)
         VALUES (?, ?, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET
           order_index = excluded.order_index,
           title = excluded.title,
           description = excluded.description,
           competency_area = excluded.competency_area`
      )
      .run(mod.id, mod.orderIndex, mod.title, mod.description, mod.competencyArea);
  }

  upsertLesson(lesson: CurriculumLesson): void {
    this.db
      .prepare(
        `INSERT INTO curriculum_lessons (id, module_id, order_index, title, summary, recipe_id, passing_score, estimated_minutes)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET
           module_id = excluded.module_id,
           order_index = excluded.order_index,
           title = excluded.title,
           summary = excluded.summary,
           recipe_id = excluded.recipe_id,
           passing_score = excluded.passing_score,
           estimated_minutes = excluded.estimated_minutes`
      )
      .run(
        lesson.id,
        lesson.moduleId,
        lesson.orderIndex,
        lesson.title,
        lesson.summary,
        lesson.recipeId,
        lesson.passingScore,
        lesson.estimatedMinutes
      );
  }

  listModules(): CurriculumModule[] {
    const rows = this.db
      .prepare('SELECT * FROM curriculum_modules ORDER BY order_index ASC')
      .all() as Record<string, unknown>[];
    return rows.map((r) => ({
      id: String(r.id),
      orderIndex: Number(r.order_index),
      title: String(r.title),
      description: String(r.description),
      competencyArea: String(r.competency_area),
    }));
  }

  listLessons(moduleId?: string): CurriculumLesson[] {
    const rows = moduleId
      ? (this.db
          .prepare('SELECT * FROM curriculum_lessons WHERE module_id = ? ORDER BY order_index ASC')
          .all(moduleId) as Record<string, unknown>[])
      : (this.db
          .prepare('SELECT * FROM curriculum_lessons ORDER BY order_index ASC')
          .all() as Record<string, unknown>[]);
    return rows.map((r) => ({
      id: String(r.id),
      moduleId: String(r.module_id),
      orderIndex: Number(r.order_index),
      title: String(r.title),
      summary: String(r.summary),
      recipeId: r.recipe_id ? String(r.recipe_id) : null,
      passingScore: Number(r.passing_score),
      estimatedMinutes: Number(r.estimated_minutes),
    }));
  }

  getLessonById(id: string): CurriculumLesson | undefined {
    const r = this.db
      .prepare('SELECT * FROM curriculum_lessons WHERE id = ?')
      .get(id) as Record<string, unknown> | undefined;
    if (!r) return undefined;
    return {
      id: String(r.id),
      moduleId: String(r.module_id),
      orderIndex: Number(r.order_index),
      title: String(r.title),
      summary: String(r.summary),
      recipeId: r.recipe_id ? String(r.recipe_id) : null,
      passingScore: Number(r.passing_score),
      estimatedMinutes: Number(r.estimated_minutes),
    };
  }

  upsertTraineeProgress(record: TraineeProgressRecord): void {
    this.db
      .prepare(
        `INSERT INTO trainee_progress (trainee_id, lesson_id, attempts, best_score, last_score, completed, last_session_id, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(trainee_id, lesson_id) DO UPDATE SET
           attempts = trainee_progress.attempts + 1,
           best_score = MAX(trainee_progress.best_score, excluded.best_score),
           last_score = excluded.last_score,
           completed = MAX(trainee_progress.completed, excluded.completed),
           last_session_id = excluded.last_session_id,
           updated_at = excluded.updated_at`
      )
      .run(
        record.traineeId,
        record.lessonId,
        record.attempts,
        record.bestScore,
        record.lastScore,
        record.completed ? 1 : 0,
        record.lastSessionId,
        record.updatedAt
      );
  }

  getTraineeProgress(traineeId: string): TraineeProgressRecord[] {
    const rows = this.db
      .prepare('SELECT * FROM trainee_progress WHERE trainee_id = ? ORDER BY updated_at DESC')
      .all(traineeId) as Record<string, unknown>[];
    return rows.map((r) => ({
      traineeId: String(r.trainee_id),
      lessonId: String(r.lesson_id),
      attempts: Number(r.attempts),
      bestScore: Number(r.best_score),
      lastScore: Number(r.last_score),
      completed: Boolean(Number(r.completed)),
      lastSessionId: String(r.last_session_id),
      updatedAt: String(r.updated_at),
    }));
  }

  // === RECIPES ===
  upsertRecipe(recipe: RecipeFormula): void {
    this.db
      .prepare(
        `INSERT INTO recipes (
           id, slug, title, category, difficulty, base_batch_grams, base_portions,
           portion_name, target_hydration_pct, target_ddt_c, target_oven_temp_c,
           ingredients_json, substitutions_json, stage_specs_json, created_at, updated_at
         )
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET
           slug = excluded.slug,
           title = excluded.title,
           category = excluded.category,
           difficulty = excluded.difficulty,
           base_batch_grams = excluded.base_batch_grams,
           base_portions = excluded.base_portions,
           portion_name = excluded.portion_name,
           target_hydration_pct = excluded.target_hydration_pct,
           target_ddt_c = excluded.target_ddt_c,
           target_oven_temp_c = excluded.target_oven_temp_c,
           ingredients_json = excluded.ingredients_json,
           substitutions_json = excluded.substitutions_json,
           stage_specs_json = excluded.stage_specs_json,
           updated_at = excluded.updated_at`
      )
      .run(
        recipe.id,
        recipe.slug,
        recipe.title,
        recipe.category,
        recipe.difficulty,
        recipe.baseBatchGrams,
        recipe.basePortions,
        recipe.portionName,
        recipe.targetHydrationPct,
        recipe.targetDesiredDoughTempC,
        recipe.targetOvenTempC,
        JSON.stringify(recipe.ingredients),
        JSON.stringify(recipe.substitutions),
        JSON.stringify(recipe.stageSpecs),
        recipe.createdAt,
        recipe.updatedAt
      );
  }

  getRecipeById(id: string): RecipeFormula | undefined {
    const r = this.db.prepare('SELECT * FROM recipes WHERE id = ?').get(id) as
      | Record<string, unknown>
      | undefined;
    return r ? mapRecipeRow(r) : undefined;
  }

  listRecipes(filters: {
    category?: string;
    difficulty?: string;
    q?: string;
    page: number;
    pageSize: number;
  }): PaginatedResult<RecipeFormula> {
    const conditions: string[] = [];
    const params: (string | number)[] = [];

    if (filters.category) {
      conditions.push('category = ?');
      params.push(filters.category);
    }
    if (filters.difficulty) {
      conditions.push('difficulty = ?');
      params.push(filters.difficulty);
    }
    if (filters.q) {
      conditions.push('(LOWER(title) LIKE ? OR LOWER(slug) LIKE ?)');
      const term = `%${filters.q.toLowerCase()}%`;
      params.push(term, term);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const countRow = this.db
      .prepare(`SELECT COUNT(*) AS cnt FROM recipes ${whereClause}`)
      .get(...params) as { cnt: number };
    const total = Number(countRow.cnt);
    const totalPages = Math.max(1, Math.ceil(total / filters.pageSize));
    const offset = (filters.page - 1) * filters.pageSize;

    const rows = this.db
      .prepare(`SELECT * FROM recipes ${whereClause} ORDER BY title ASC LIMIT ? OFFSET ?`)
      .all(...params, filters.pageSize, offset) as Record<string, unknown>[];

    return {
      items: rows.map(mapRecipeRow),
      total,
      page: filters.page,
      pageSize: filters.pageSize,
      totalPages,
    };
  }

  // === SESSIONS ===
  createSession(session: TrainingSession): TrainingSession {
    this.db
      .prepare(
        `INSERT INTO training_sessions (
           id, trainee_id, cohort_id, recipe_id, lesson_id, mode, scale_factor,
           applied_substitutions_json, current_stage, stage_started_at, started_at,
           completed_at, environment_json, actions_completed_json, emitted_alerts_json,
           injected_faults_json, scaling_verified, version, updated_at
         )
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        session.id,
        session.traineeId,
        session.cohortId,
        session.recipeId,
        session.lessonId,
        session.mode,
        session.scaleFactor,
        JSON.stringify(session.appliedSubstitutions),
        session.currentStage,
        session.stageStartedAt,
        session.startedAt,
        session.completedAt,
        JSON.stringify(session.environment),
        JSON.stringify(session.actionsCompletedInStage),
        JSON.stringify(session.emittedAlerts),
        JSON.stringify(session.injectedFaults),
        session.scalingVerified ? 1 : 0,
        session.version,
        session.updatedAt
      );
    return session;
  }

  getSessionById(id: string): TrainingSession | undefined {
    const r = this.db
      .prepare('SELECT * FROM training_sessions WHERE id = ?')
      .get(id) as Record<string, unknown> | undefined;
    return r ? mapSessionRow(r) : undefined;
  }

  listSessions(filters: {
    traineeId?: string;
    cohortId?: string;
    stage?: string;
    page: number;
    pageSize: number;
  }): PaginatedResult<TrainingSession> {
    const conditions: string[] = [];
    const params: (string | number)[] = [];

    if (filters.traineeId) {
      conditions.push('trainee_id = ?');
      params.push(filters.traineeId);
    }
    if (filters.cohortId) {
      conditions.push('cohort_id = ?');
      params.push(filters.cohortId);
    }
    if (filters.stage) {
      conditions.push('current_stage = ?');
      params.push(filters.stage);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const countRow = this.db
      .prepare(`SELECT COUNT(*) AS cnt FROM training_sessions ${whereClause}`)
      .get(...params) as { cnt: number };
    const total = Number(countRow.cnt);
    const totalPages = Math.max(1, Math.ceil(total / filters.pageSize));
    const offset = (filters.page - 1) * filters.pageSize;

    const rows = this.db
      .prepare(
        `SELECT * FROM training_sessions ${whereClause} ORDER BY started_at DESC LIMIT ? OFFSET ?`
      )
      .all(...params, filters.pageSize, offset) as Record<string, unknown>[];

    return {
      items: rows.map(mapSessionRow),
      total,
      page: filters.page,
      pageSize: filters.pageSize,
      totalPages,
    };
  }

  /**
   * Optimistic concurrency update: checks expectedVersion against persisted version.
   */
  updateSessionOptimistic(
    session: TrainingSession,
    expectedVersion: number
  ): TrainingSession {
    const info = this.db
      .prepare(
        `UPDATE training_sessions
         SET current_stage = ?,
             stage_started_at = ?,
             completed_at = ?,
             environment_json = ?,
             actions_completed_json = ?,
             emitted_alerts_json = ?,
             injected_faults_json = ?,
             scaling_verified = ?,
             version = ?,
             updated_at = ?
         WHERE id = ? AND version = ?`
      )
      .run(
        session.currentStage,
        session.stageStartedAt,
        session.completedAt,
        JSON.stringify(session.environment),
        JSON.stringify(session.actionsCompletedInStage),
        JSON.stringify(session.emittedAlerts),
        JSON.stringify(session.injectedFaults),
        session.scalingVerified ? 1 : 0,
        session.version,
        session.updatedAt,
        session.id,
        expectedVersion
      );

    if (info.changes === 0) {
      throw new AppError(
        409,
        'VERSION_CONFLICT',
        `Session ${session.id} was modified concurrently (expected version ${expectedVersion}). Reload latest session state and retry.`
      );
    }

    return session;
  }

  // === ACTIONS, MISTAKES & EVALUATIONS ===
  insertSessionAction(action: SessionActionRecord): void {
    this.db
      .prepare(
        `INSERT INTO session_actions (id, session_id, stage, action_type, actor_user_id, payload_json, recorded_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        action.id,
        action.sessionId,
        action.stage,
        action.actionType,
        action.actorUserId,
        JSON.stringify(action.payload),
        action.recordedAt
      );
  }

  listSessionActions(sessionId: string): SessionActionRecord[] {
    const rows = this.db
      .prepare('SELECT * FROM session_actions WHERE session_id = ? ORDER BY recorded_at ASC')
      .all(sessionId) as Record<string, unknown>[];
    return rows.map((r) => ({
      id: String(r.id),
      sessionId: String(r.session_id),
      stage: String(r.stage) as BatchStage,
      actionType: String(r.action_type),
      actorUserId: String(r.actor_user_id),
      payload: JSON.parse(String(r.payload_json)),
      recordedAt: String(r.recorded_at),
    }));
  }

  insertMistake(mistake: MistakeRecord): void {
    this.db
      .prepare(
        `INSERT INTO session_mistakes (id, session_id, code, stage, severity, points_deducted, summary, remediation, lesson_id, injected, detected_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        mistake.id,
        mistake.sessionId,
        mistake.code,
        mistake.stage,
        mistake.severity,
        mistake.pointsDeducted,
        mistake.summary,
        mistake.remediation,
        mistake.lessonId ?? null,
        mistake.injected ? 1 : 0,
        mistake.detectedAt
      );
  }

  listSessionMistakes(sessionId: string): MistakeRecord[] {
    const rows = this.db
      .prepare('SELECT * FROM session_mistakes WHERE session_id = ? ORDER BY detected_at ASC')
      .all(sessionId) as Record<string, unknown>[];
    return rows.map(mapMistakeRow);
  }

  insertEvaluation(report: EvaluationReport): void {
    this.db
      .prepare(
        `INSERT INTO evaluations (
           id, session_id, trainee_id, recipe_id, automated_score, final_score, passed,
           competencies_json, recommendations_json, recommended_lesson_ids_json,
           instructor_override_score, instructor_notes, overridden_by_user_id,
           evaluated_at, updated_at
         )
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        report.id,
        report.sessionId,
        report.traineeId,
        report.recipeId,
        report.automatedScore,
        report.finalScore,
        report.passed ? 1 : 0,
        JSON.stringify(report.competencies),
        JSON.stringify(report.recommendations),
        JSON.stringify(report.recommendedLessonIds),
        report.instructorOverrideScore,
        report.instructorNotes,
        report.overriddenByUserId,
        report.evaluatedAt,
        report.updatedAt
      );
  }

  getEvaluationBySessionId(sessionId: string): EvaluationReport | undefined {
    const r = this.db
      .prepare('SELECT * FROM evaluations WHERE session_id = ?')
      .get(sessionId) as Record<string, unknown> | undefined;
    if (!r) return undefined;
    const mistakes = this.listSessionMistakes(sessionId);
    return {
      id: String(r.id),
      sessionId: String(r.session_id),
      traineeId: String(r.trainee_id),
      recipeId: String(r.recipe_id),
      automatedScore: Number(r.automated_score),
      finalScore: Number(r.final_score),
      passed: Boolean(Number(r.passed)),
      competencies: JSON.parse(String(r.competencies_json)),
      mistakes,
      recommendations: JSON.parse(String(r.recommendations_json)),
      recommendedLessonIds: JSON.parse(String(r.recommended_lesson_ids_json)),
      instructorOverrideScore:
        r.instructor_override_score !== null ? Number(r.instructor_override_score) : null,
      instructorNotes: r.instructor_notes ? String(r.instructor_notes) : null,
      overriddenByUserId: r.overridden_by_user_id ? String(r.overridden_by_user_id) : null,
      evaluatedAt: String(r.evaluated_at),
      updatedAt: String(r.updated_at),
    };
  }

  updateEvaluationOverride(report: EvaluationReport): void {
    this.db
      .prepare(
        `UPDATE evaluations
         SET final_score = ?,
             passed = ?,
             instructor_override_score = ?,
             instructor_notes = ?,
             overridden_by_user_id = ?,
             updated_at = ?
         WHERE id = ?`
      )
      .run(
        report.finalScore,
        report.passed ? 1 : 0,
        report.instructorOverrideScore,
        report.instructorNotes,
        report.overriddenByUserId,
        report.updatedAt,
        report.id
      );
  }

  // === AUDIT LOGS ===
  insertAuditLog(entry: AuditLogEntry): void {
    this.db
      .prepare(
        `INSERT INTO audit_logs (id, actor_user_id, actor_role, action, entity_type, entity_id, details_json, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        entry.id,
        entry.actorUserId,
        entry.actorRole,
        entry.action,
        entry.entityType,
        entry.entityId,
        JSON.stringify(entry.details),
        entry.createdAt
      );
  }

  listAuditLogs(filters: {
    entityType?: string;
    entityId?: string;
    page: number;
    pageSize: number;
  }): PaginatedResult<AuditLogEntry> {
    const conditions: string[] = [];
    const params: (string | number)[] = [];
    if (filters.entityType) {
      conditions.push('entity_type = ?');
      params.push(filters.entityType);
    }
    if (filters.entityId) {
      conditions.push('entity_id = ?');
      params.push(filters.entityId);
    }
    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const countRow = this.db
      .prepare(`SELECT COUNT(*) AS cnt FROM audit_logs ${whereClause}`)
      .get(...params) as { cnt: number };
    const total = Number(countRow.cnt);
    const totalPages = Math.max(1, Math.ceil(total / filters.pageSize));
    const offset = (filters.page - 1) * filters.pageSize;

    const rows = this.db
      .prepare(
        `SELECT * FROM audit_logs ${whereClause} ORDER BY created_at DESC LIMIT ? OFFSET ?`
      )
      .all(...params, filters.pageSize, offset) as Record<string, unknown>[];

    return {
      items: rows.map((r) => ({
        id: String(r.id),
        actorUserId: String(r.actor_user_id),
        actorRole: String(r.actor_role) as UserRole,
        action: String(r.action),
        entityType: String(r.entity_type),
        entityId: String(r.entity_id),
        details: JSON.parse(String(r.details_json)),
        createdAt: String(r.created_at),
      })),
      total,
      page: filters.page,
      pageSize: filters.pageSize,
      totalPages,
    };
  }

  // === IDEMPOTENCY KEYS ===
  getIdempotencyRecord(
    key: string,
    actorUserId: string,
    method: string,
    path: string
  ): IdempotencyRecord | undefined {
    const r = this.db
      .prepare(
        `SELECT * FROM idempotency_keys
         WHERE key = ? AND actor_user_id = ? AND method = ? AND path = ?`
      )
      .get(key, actorUserId, method, path) as Record<string, unknown> | undefined;
    if (!r) return undefined;
    return {
      key: String(r.key),
      actorUserId: String(r.actor_user_id),
      method: String(r.method),
      path: String(r.path),
      requestHash: String(r.request_hash),
      statusCode: Number(r.status_code),
      responseJson: String(r.response_json),
      createdAt: String(r.created_at),
      expiresAt: String(r.expires_at),
    };
  }

  saveIdempotencyRecord(rec: IdempotencyRecord): void {
    this.db
      .prepare(
        `INSERT OR REPLACE INTO idempotency_keys (key, actor_user_id, method, path, request_hash, status_code, response_json, created_at, expires_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        rec.key,
        rec.actorUserId,
        rec.method,
        rec.path,
        rec.requestHash,
        rec.statusCode,
        rec.responseJson,
        rec.createdAt,
        rec.expiresAt
      );
  }
}
