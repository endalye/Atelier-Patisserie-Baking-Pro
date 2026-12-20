import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

export function createSqliteDatabase(dbPath: string): DatabaseSync {
  if (dbPath !== ':memory:') {
    const resolvedDir = path.dirname(path.resolve(dbPath));
    fs.mkdirSync(resolvedDir, { recursive: true });
  }

  const db = new DatabaseSync(dbPath);
  if (dbPath !== ':memory:') {
    db.exec('PRAGMA journal_mode = WAL;');
  }
  db.exec('PRAGMA foreign_keys = ON;');
  db.exec('PRAGMA busy_timeout = 5000;');

  applyMigrations(db);
  return db;
}

export function applyMigrations(db: DatabaseSync): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      display_name TEXT NOT NULL,
      role TEXT NOT NULL CHECK (role IN ('trainee', 'instructor', 'admin')),
      firebase_uid TEXT UNIQUE,
      password_hash TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS cohorts (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      code TEXT NOT NULL UNIQUE,
      instructor_id TEXT NOT NULL REFERENCES users(id),
      start_date TEXT NOT NULL,
      end_date TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS cohort_enrollments (
      cohort_id TEXT NOT NULL REFERENCES cohorts(id) ON DELETE CASCADE,
      trainee_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      enrolled_at TEXT NOT NULL,
      PRIMARY KEY (cohort_id, trainee_id)
    );

    CREATE TABLE IF NOT EXISTS curriculum_modules (
      id TEXT PRIMARY KEY,
      order_index INTEGER NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      competency_area TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS curriculum_lessons (
      id TEXT PRIMARY KEY,
      module_id TEXT NOT NULL REFERENCES curriculum_modules(id) ON DELETE CASCADE,
      order_index INTEGER NOT NULL,
      title TEXT NOT NULL,
      summary TEXT NOT NULL,
      recipe_id TEXT,
      passing_score INTEGER NOT NULL DEFAULT 75,
      estimated_minutes INTEGER NOT NULL DEFAULT 60
    );

    CREATE TABLE IF NOT EXISTS recipes (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      difficulty TEXT NOT NULL CHECK (difficulty IN ('foundational', 'intermediate', 'master')),
      base_batch_grams REAL NOT NULL,
      base_portions INTEGER NOT NULL,
      portion_name TEXT NOT NULL,
      target_hydration_pct REAL NOT NULL,
      target_ddt_c REAL NOT NULL,
      target_oven_temp_c REAL NOT NULL,
      ingredients_json TEXT NOT NULL,
      substitutions_json TEXT NOT NULL,
      stage_specs_json TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS training_sessions (
      id TEXT PRIMARY KEY,
      trainee_id TEXT NOT NULL REFERENCES users(id),
      cohort_id TEXT REFERENCES cohorts(id),
      recipe_id TEXT NOT NULL REFERENCES recipes(id),
      lesson_id TEXT REFERENCES curriculum_lessons(id),
      mode TEXT NOT NULL CHECK (mode IN ('guided_practice', 'exam_assessment', 'fault_injection_lab')),
      scale_factor REAL NOT NULL,
      applied_substitutions_json TEXT NOT NULL DEFAULT '{}',
      current_stage TEXT NOT NULL,
      stage_started_at TEXT NOT NULL,
      started_at TEXT NOT NULL,
      completed_at TEXT,
      environment_json TEXT NOT NULL,
      actions_completed_json TEXT NOT NULL DEFAULT '[]',
      emitted_alerts_json TEXT NOT NULL DEFAULT '[]',
      injected_faults_json TEXT NOT NULL DEFAULT '[]',
      scaling_verified INTEGER NOT NULL DEFAULT 0,
      version INTEGER NOT NULL DEFAULT 1,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_sessions_trainee ON training_sessions (trainee_id, started_at DESC);
    CREATE INDEX IF NOT EXISTS idx_sessions_cohort ON training_sessions (cohort_id, current_stage);

    CREATE TABLE IF NOT EXISTS session_actions (
      id TEXT PRIMARY KEY,
      session_id TEXT NOT NULL REFERENCES training_sessions(id) ON DELETE CASCADE,
      stage TEXT NOT NULL,
      action_type TEXT NOT NULL,
      actor_user_id TEXT NOT NULL REFERENCES users(id),
      payload_json TEXT NOT NULL DEFAULT '{}',
      recorded_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS session_mistakes (
      id TEXT PRIMARY KEY,
      session_id TEXT NOT NULL REFERENCES training_sessions(id) ON DELETE CASCADE,
      code TEXT NOT NULL,
      stage TEXT NOT NULL,
      severity TEXT NOT NULL CHECK (severity IN ('minor', 'major', 'critical')),
      points_deducted INTEGER NOT NULL,
      summary TEXT NOT NULL,
      remediation TEXT NOT NULL,
      lesson_id TEXT,
      injected INTEGER NOT NULL DEFAULT 0,
      detected_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS evaluations (
      id TEXT PRIMARY KEY,
      session_id TEXT NOT NULL UNIQUE REFERENCES training_sessions(id) ON DELETE CASCADE,
      trainee_id TEXT NOT NULL REFERENCES users(id),
      recipe_id TEXT NOT NULL REFERENCES recipes(id),
      automated_score INTEGER NOT NULL,
      final_score INTEGER NOT NULL,
      passed INTEGER NOT NULL,
      competencies_json TEXT NOT NULL,
      recommendations_json TEXT NOT NULL,
      recommended_lesson_ids_json TEXT NOT NULL,
      instructor_override_score INTEGER,
      instructor_notes TEXT,
      overridden_by_user_id TEXT REFERENCES users(id),
      evaluated_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS trainee_progress (
      trainee_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      lesson_id TEXT NOT NULL REFERENCES curriculum_lessons(id) ON DELETE CASCADE,
      attempts INTEGER NOT NULL DEFAULT 0,
      best_score INTEGER NOT NULL DEFAULT 0,
      last_score INTEGER NOT NULL DEFAULT 0,
      completed INTEGER NOT NULL DEFAULT 0,
      last_session_id TEXT NOT NULL REFERENCES training_sessions(id),
      updated_at TEXT NOT NULL,
      PRIMARY KEY (trainee_id, lesson_id)
    );

    CREATE TABLE IF NOT EXISTS audit_logs (
      id TEXT PRIMARY KEY,
      actor_user_id TEXT NOT NULL REFERENCES users(id),
      actor_role TEXT NOT NULL,
      action TEXT NOT NULL,
      entity_type TEXT NOT NULL,
      entity_id TEXT NOT NULL,
      details_json TEXT NOT NULL DEFAULT '{}',
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_audit_entity ON audit_logs (entity_type, entity_id, created_at DESC);

    CREATE TABLE IF NOT EXISTS idempotency_keys (
      key TEXT NOT NULL,
      actor_user_id TEXT NOT NULL,
      method TEXT NOT NULL,
      path TEXT NOT NULL,
      request_hash TEXT NOT NULL,
      status_code INTEGER NOT NULL,
      response_json TEXT NOT NULL,
      created_at TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      PRIMARY KEY (key, actor_user_id, method, path)
    );
  `);
}

export function runInTransaction<T>(db: DatabaseSync, fn: () => T): T {
  db.exec('BEGIN IMMEDIATE;');
  try {
    const result = fn();
    db.exec('COMMIT;');
    return result;
  } catch (err) {
    try {
      db.exec('ROLLBACK;');
    } catch {
      // Ignore rollback errors if connection already closed
    }
    throw err;
  }
}
