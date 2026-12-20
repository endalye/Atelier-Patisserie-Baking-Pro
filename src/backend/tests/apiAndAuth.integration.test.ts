import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import { WebSocket } from 'ws';
import { createBackendApp } from '../app.ts';
import { ManualClock } from '../domain/clock.ts';

test('REST API auth, RBAC, idempotency, pagination, and real-time WebSocket broadcasts', async () => {
  const clock = new ManualClock('2026-12-17T11:00:00.000Z');
  const ctx = await createBackendApp({ dbPath: ':memory:', clock });

  // Attach real HTTP + WebSocket server on ephemeral port 0
  const server = http.createServer((req, res) => {
    ctx.fastify.routing(req, res);
  });
  ctx.hub.attachWebSocketServer(
    server,
    async (token) => {
      const p = await ctx.authService.verifyBearerToken(token);
      return p ? { userId: p.userId, role: p.role } : null;
    },
    async (principal, channel) => {
      if (principal.role === 'admin') return true;
      if (channel.startsWith('session:')) {
        const s = ctx.repo.getSessionById(channel.slice('session:'.length));
        return Boolean(s && (s.traineeId === principal.userId || principal.role === 'instructor'));
      }
      return false;
    }
  );
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address() as { port: number };

  try {
    // 1. Unauthenticated request is rejected (401)
    const unauthRes = await ctx.fastify.inject({ method: 'GET', url: '/api/v1/recipes' });
    assert.equal(unauthRes.statusCode, 401);

    // 2. Bootstrap admin & verify second bootstrap is locked (403)
    const adminRes = await ctx.fastify.inject({
      method: 'POST',
      url: '/api/v1/auth/bootstrap-admin',
      payload: {
        email: 'head.admin@bakery.test',
        password: 'AdminSecretPassword1!',
        displayName: 'Admin Chef',
      },
    });
    assert.equal(adminRes.statusCode, 201);
    const adminToken = adminRes.json().data.accessToken as string;

    const secondBootstrap = await ctx.fastify.inject({
      method: 'POST',
      url: '/api/v1/auth/bootstrap-admin',
      payload: {
        email: 'attacker@bakery.test',
        password: 'Password123!',
        displayName: 'Attacker',
      },
    });
    assert.equal(secondBootstrap.statusCode, 403);

    // 3. Register two trainees & create instructor
    const t1Res = await ctx.fastify.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'trainee1@bakery.test',
        password: 'TraineePassword1!',
        displayName: 'Trainee One',
      },
    });
    assert.equal(t1Res.statusCode, 201);
    const t1Token = t1Res.json().data.accessToken as string;
    const t1Id = t1Res.json().data.user.id as string;

    const t2Res = await ctx.fastify.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'trainee2@bakery.test',
        password: 'TraineePassword2!',
        displayName: 'Trainee Two',
      },
    });
    const t2Token = t2Res.json().data.accessToken as string;

    // 4. Paginated recipes & scaling endpoint
    const listRecRes = await ctx.fastify.inject({
      method: 'GET',
      url: '/api/v1/recipes?page=1&pageSize=2&category=Breads+%26+Viennoiserie',
      headers: { authorization: `Bearer ${t1Token}` },
    });
    assert.equal(listRecRes.statusCode, 200);
    assert.equal(listRecRes.json().data.length, 2);
    assert.equal(listRecRes.json().meta.total, 2);

    const scaleRes = await ctx.fastify.inject({
      method: 'POST',
      url: '/api/v1/recipes/rec_country_sourdough/scale',
      headers: { authorization: `Bearer ${t1Token}` },
      payload: { scaleFactor: 4 },
    });
    assert.equal(scaleRes.statusCode, 200);
    assert.equal(scaleRes.json().data.totalFlourGrams, 4400);

    // 5. Idempotent session creation
    const idemKey = 'start-batch-001';
    const createSesRes = await ctx.fastify.inject({
      method: 'POST',
      url: '/api/v1/sessions',
      headers: {
        authorization: `Bearer ${t1Token}`,
        'idempotency-key': idemKey,
      },
      payload: { recipeId: 'rec_country_sourdough', scaleFactor: 1 },
    });
    assert.equal(createSesRes.statusCode, 201);
    const sessionId = createSesRes.json().data.session.id as string;

    // Replay same key + same payload -> returns cached 201 with idempotentReplay: true
    const replayRes = await ctx.fastify.inject({
      method: 'POST',
      url: '/api/v1/sessions',
      headers: {
        authorization: `Bearer ${t1Token}`,
        'idempotency-key': idemKey,
      },
      payload: { recipeId: 'rec_country_sourdough', scaleFactor: 1 },
    });
    assert.equal(replayRes.statusCode, 201);
    assert.equal(replayRes.json().data.session.id, sessionId);
    assert.equal(replayRes.json().meta.idempotentReplay, true);

    // Same key + different payload -> 409 IDEMPOTENCY_CONFLICT
    const conflictIdem = await ctx.fastify.inject({
      method: 'POST',
      url: '/api/v1/sessions',
      headers: {
        authorization: `Bearer ${t1Token}`,
        'idempotency-key': idemKey,
      },
      payload: { recipeId: 'rec_classic_croissants', scaleFactor: 2 },
    });
    assert.equal(conflictIdem.statusCode, 409);
    assert.equal(conflictIdem.json().error.code, 'IDEMPOTENCY_CONFLICT');

    // 6. RBAC isolation: trainee2 cannot read trainee1's session (403); trainee1 cannot inject faults (403)
    const crossRead = await ctx.fastify.inject({
      method: 'GET',
      url: `/api/v1/sessions/${sessionId}`,
      headers: { authorization: `Bearer ${t2Token}` },
    });
    assert.equal(crossRead.statusCode, 403);

    const traineeFaultAttempt = await ctx.fastify.inject({
      method: 'POST',
      url: `/api/v1/sessions/${sessionId}/faults`,
      headers: { authorization: `Bearer ${t1Token}` },
      payload: { code: 'TEST', description: 'Should fail' },
    });
    assert.equal(traineeFaultAttempt.statusCode, 403);

    // 7. WebSocket live event streaming verification
    const receivedEvents: { type: string; payload: Record<string, unknown> }[] = [];
    const ws = new WebSocket(
      `ws://127.0.0.1:${address.port}/ws/training?token=${encodeURIComponent(t1Token)}&sessionId=${sessionId}`
    );

    ws.on('message', (raw) => {
      receivedEvents.push(JSON.parse(raw.toString()));
    });

    await new Promise<void>((resolve, reject) => {
      ws.once('open', () => resolve());
      ws.once('error', reject);
    });

    // Wait for initial subscription acknowledgement
    for (let i = 0; i < 20 && !receivedEvents.some((e) => e.type === 'session.subscribed'); i++) {
      await new Promise((r) => setTimeout(r, 15));
    }

    // Admin injects a fault -> live WebSocket event broadcast
    const faultRes = await ctx.fastify.inject({
      method: 'POST',
      url: `/api/v1/sessions/${sessionId}/faults`,
      headers: { authorization: `Bearer ${adminToken}` },
      payload: {
        code: 'PROOFER_HUMIDITY_DROP',
        description: 'Humidifier reservoir depleted.',
        environmentDelta: { humidityPct: -20 },
      },
    });
    assert.equal(faultRes.statusCode, 201);

    // Trainee triggers stage transition -> live WebSocket event broadcast
    const transRes = await ctx.fastify.inject({
      method: 'POST',
      url: `/api/v1/sessions/${sessionId}/transition`,
      headers: { authorization: `Bearer ${t1Token}` },
      payload: { targetStage: 'MIXING_AUTOLYSE', forceSkipChecks: true },
    });
    assert.equal(transRes.statusCode, 200);

    for (let i = 0; i < 20 && !receivedEvents.some((e) => e.type === 'session.state_changed'); i++) {
      await new Promise((r) => setTimeout(r, 15));
    }
    ws.close();

    const types = receivedEvents.map((e) => e.type);
    assert.ok(types.includes('session.subscribed'));
    assert.ok(types.includes('session.fault_injected'));
    assert.ok(types.includes('session.state_changed'));

    // Enroll trainee1 in cohort and verify leaderboard
    const enrollRes = await ctx.fastify.inject({
      method: 'POST',
      url: '/api/v1/cohorts/coh_2026_artisan/enroll',
      headers: { authorization: `Bearer ${adminToken}` },
      payload: { traineeId: t1Id },
    });
    assert.equal(enrollRes.statusCode, 201);

    const lbRes = await ctx.fastify.inject({
      method: 'GET',
      url: '/api/v1/cohorts/coh_2026_artisan/leaderboard',
      headers: { authorization: `Bearer ${t1Token}` },
    });
    assert.equal(lbRes.statusCode, 200);
    assert.equal(lbRes.json().data.standings.length, 1);
    assert.equal(lbRes.json().data.standings[0].traineeId, t1Id);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    await ctx.close();
  }
});
