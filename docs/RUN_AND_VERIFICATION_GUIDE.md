# Bakery Training Backend — Run & Verification Guide

## 1. Environment Variables

Copy `.env.example` (or configure secrets in AI Studio):

- `PORT` — HTTP & WebSocket port (default `3000`).
- `BAKERY_DB_PATH` — Path to SQLite database file (default `./data/bakery_training.sqlite`).
- `REDIS_URL` — Optional external Redis URL (uses in-process `InMemoryRedisBroker` when unset).
- `AUTH_TOKEN_SECRET` — Optional HMAC signing secret (>= 16 chars; ephemeral 32-byte random secret generated in memory if unset).
- `ADMIN_BOOTSTRAP_PASSCODE` — Optional passcode guarding `POST /api/v1/auth/bootstrap-admin`. When unset, the first admin claim succeeds once and automatically locks.

---

## 2. Commands

```bash
# Run automated unit + integration test suite (scaling, state machine, grading, auth/RBAC, WebSockets)
npm test

# Type-check entire frontend + backend TypeScript codebase
npm run lint

# Build Vite frontend bundle (dist/)
npm run build

# Start unified server (Fastify /api/v1 + WebSocket /ws/training + Vite SPA on port 3000)
npm run dev
```

---

## 3. End-to-End Verification Flow (`curl`)

### Step 1: Bootstrap First Admin & Register a Trainee
```bash
# Bootstrap initial admin (one-time claim)
curl -s -X POST http://localhost:3000/api/v1/auth/bootstrap-admin \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@atelier.local","password":"AdminPassword123!","displayName":"Chef Admin"}'

# Register trainee account
TRAINEE_TOKEN=$(curl -s -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"trainee@atelier.local","password":"TraineePassword123!","displayName":"Maya Baker"}' \
  | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8')); console.log(d.data.accessToken)")
```

### Step 2: List & Dynamically Scale a Master Recipe (4x with Yeast Substitution)
```bash
curl -s "http://localhost:3000/api/v1/recipes?page=1&pageSize=10" \
  -H "Authorization: Bearer $TRAINEE_TOKEN"

curl -s -X POST http://localhost:3000/api/v1/recipes/rec_classic_croissants/scale \
  -H "Authorization: Bearer $TRAINEE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"scaleFactor":4,"substitutions":{"ing_fresh_yeast":"Instant dry yeast"}}'
```

### Step 3: Start an Idempotent Training Simulation Session
```bash
SESSION_ID=$(curl -s -X POST http://localhost:3000/api/v1/sessions \
  -H "Authorization: Bearer $TRAINEE_TOKEN" \
  -H "Idempotency-Key: demo-batch-001" \
  -H "Content-Type: application/json" \
  -d '{"recipeId":"rec_country_sourdough","lessonId":"lesson-bulk-fermentation","mode":"guided_practice","scaleFactor":2}' \
  | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8')); console.log(d.data.session.id)")
```

### Step 4: Subscribe to Live WebSocket Events & Perform Actions
- WebSocket endpoint: `ws://localhost:3000/ws/training?token=$TRAINEE_TOKEN&sessionId=$SESSION_ID`
- SSE fallback: `GET http://localhost:3000/api/v1/sessions/$SESSION_ID/events`

```bash
# Record SOP action
curl -s -X POST "http://localhost:3000/api/v1/sessions/$SESSION_ID/actions" \
  -H "Authorization: Bearer $TRAINEE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"actionType":"calibrate_scale"}'

# Update environment telemetry (e.g., check dough temperature)
curl -s -X PATCH "http://localhost:3000/api/v1/sessions/$SESSION_ID/environment" \
  -H "Authorization: Bearer $TRAINEE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"doughTempC":25.2,"ambientTempC":24}'
```
