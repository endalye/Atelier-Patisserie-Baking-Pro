# Bakery Training Backend — System Architecture & Data Model

## 1. Architecture Overview

The backend is organized as a clean, layered TypeScript service integrated into `server.ts` alongside the Vite React workspace on port `3000`:

1. **Pure Domain Layer (`src/backend/domain/`)** — Zero HTTP, database, or WebSocket dependencies:
   - `clock.ts`: Injectable `Clock` interface (`SystemClock` for production, `ManualClock` for deterministic time-travel testing).
   - `scalingEngine.ts`: Baker's percentage math, true dough hydration (water equivalents from liquid, milk, eggs, and levain), dynamic `0.25x–50x` batch scaling, culinary rounding, substitution multipliers, and trainee scaling verification.
   - `simulationEngine.ts`: Deterministic 10-stage process state machine, Q10 biological fermentation kinetics (`2^((T - T_ref) / 8) * starterActivity`), thermal baking rate adjustments, critical intervention alert windows, and automated mistake detection.
   - `evaluationEngine.ts`: Weighted 5-pillar competency rubric (`Scaling 20%`, `Thermal/Hydration 20%`, `Fermentation/Gluten 25%`, `Baking/Crust 20%`, `SOP Discipline/Timing 15%`), structured remediation recommendations, lesson links, and instructor score overrides.

2. **Persistence & Transactions (`src/backend/db/`, `src/backend/repositories/`)**:
   - `sqlite.ts`: Transactional SQLite (`node:sqlite` with WAL mode, `PRAGMA foreign_keys = ON`, `BEGIN IMMEDIATE` ACID transactions).
   - `migrations/001_postgres_schema.sql`: Equivalent PostgreSQL 16 relational DDL migration.
   - `bakeryRepository.ts`: Parameterized queries, pagination/filtering, optimistic concurrency (`WHERE id = ? AND version = ?`), idempotency cache, and immutable audit trail persistence.

3. **Auth, RBAC & Real-Time Layer (`src/backend/auth/`, `src/backend/realtime/`, `src/backend/transport/`)**:
   - `authService.ts`: Verifies Firebase ID tokens (`firebase-admin/auth`) and native `scrypt` + HMAC-SHA256 Bearer tokens; enforces `trainee`, `instructor`, and `admin` roles with session ownership and cohort membership checks.
   - `broker.ts`: Redis-compatible `RealtimeBroker` (`InMemoryRedisBroker` default, swappable via `REDIS_URL`) + `TrainingRealtimeHub` serving WebSockets (`/ws/training`) and SSE (`/api/v1/sessions/:id/events`).
   - `routes.ts`, `schemas.ts`, `errorHandler.ts`: Fastify `/api/v1/*` REST layer with Zod v4 validation, `{ ok, data, meta }` / `{ ok, error }` envelopes, and `Idempotency-Key` enforcement.

### Environment & Infrastructure Assumptions
- **Cloud SQL Quota Pivot**: The host Google Cloud project exceeded its Cloud SQL Developer Edition quota (`DEVELOPER_EDITION_QUOTA_PER_PROJECT_EXHAUSTED`, max 2 apps per project). To guarantee immediate, zero-setup ACID relational persistence while preserving full PostgreSQL compatibility, runtime storage uses Node 22's native transactional SQLite engine alongside the reference PostgreSQL DDL in `src/backend/db/migrations/001_postgres_schema.sql`.
- **Redis Abstraction**: Because no standalone Redis daemon runs in the single-container preview, `InMemoryRedisBroker` implements the `RealtimeBroker` Pub/Sub and TTL interface in-process.
- **Firebase Auth**: Because this project is Google-hosted (Starter Tier), `firebase-admin` is used strictly for zero-IAM `verifyIdToken()` verification while relational training records live in the backend SQL database.

---

## 2. Entity-Relationship Model

```
users (id, email, display_name, role, firebase_uid, password_hash)
  ├──< cohorts (instructor_id -> users.id)
  ├──< cohort_enrollments (cohort_id, trainee_id)
  ├──< training_sessions (trainee_id, cohort_id, recipe_id, lesson_id, current_stage, environment_json, version)
  │      ├──< session_actions (session_id, stage, action_type, actor_user_id, payload_json)
  │      ├──< session_mistakes (session_id, code, stage, severity, points_deducted, remediation, lesson_id)
  │      └──1 evaluations (session_id, automated_score, final_score, passed, competencies_json, overridden_by_user_id)
  └──< trainee_progress (trainee_id, lesson_id, attempts, best_score, completed, last_session_id)

curriculum_modules ──< curriculum_lessons (module_id, recipe_id, passing_score)
recipes (id, slug, category, difficulty, ingredients_json, substitutions_json, stage_specs_json)
audit_logs (actor_user_id, actor_role, action, entity_type, entity_id, details_json)
idempotency_keys (key, actor_user_id, method, path, request_hash, status_code, response_json)
```

---

## 3. Batch Process State Machine

Canonical happy-path DAG (with `ABORTED` reachable from any non-terminal stage):

```
MISE_EN_PLACE
  └─> MIXING_AUTOLYSE
        └─> BULK_FERMENTATION
              └─> DIVIDING_PRESHAPING
                    └─> PROOFING
                          └─> BAKING
                                └─> COOLING
                                      └─> QUALITY_EVALUATION
                                            └─> COMPLETED (Terminal)
```

### Stage Rules & Mistake Detection
- **Strict Transitions**: Out-of-order jumps return `400 INVALID_STAGE_TRANSITION`; mutations on `COMPLETED` or `ABORTED` return `409 SESSION_TERMINAL`.
- **Optimistic Concurrency**: Passing stale `expectedVersion` returns `409 VERSION_CONFLICT`.
- **Guided vs Exam/Fault Modes**:
  - `guided_practice`: Blocks stage advancement if required SOP actions (`fold_1`, `fold_2`, `fold_3`, `poke_test`, `vent_steam`) are incomplete.
  - `exam_assessment` / `fault_injection_lab`: Allows advancing with `forceSkipChecks: true` and records structured mistake penalties (`SKIPPED_FOLD`, `INVALID_SEQUENCE`, `UNDER_FERMENTED`, `OVER_FERMENTED`, `UNDER_PROOFED`, `OVER_PROOFED`, `WRONG_DOUGH_TEMP`, `WRONG_OVEN_TEMP`, `LOW_HUMIDITY_SKINNING`, `UNDER_BAKED`, `OVER_BAKED`, `PREMATURE_SLICE`, `INJECTED_FAULT_UNMITIGATED`).
