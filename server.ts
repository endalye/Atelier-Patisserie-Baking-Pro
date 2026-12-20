import 'dotenv/config';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import express from 'express';
import { createBackendApp } from './src/backend/app.ts';

async function startServer() {
  const port = Number(process.env['PORT'] ?? 3000);
  const isProd = process.env['NODE_ENV'] === 'production';
  const backend = await createBackendApp();

  const frontendApp = express();
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    frontendApp.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    if (fs.existsSync(distDir)) {
      frontendApp.use(express.static(distDir));
      frontendApp.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  const server = http.createServer((req, res) => {
    const reqUrl = req.url ?? '/';
    if (reqUrl.startsWith('/api/')) {
      backend.fastify.routing(req, res);
      return;
    }
    frontendApp(req, res);
  });

  backend.hub.attachWebSocketServer(
    server,
    async (token) => {
      const principal = await backend.authService.verifyBearerToken(token);
      if (!principal) return null;
      return { userId: principal.userId, role: principal.role };
    },
    async (principal, channel) => {
      if (principal.role === 'admin') return true;
      if (channel.startsWith('session:')) {
        const sessionId = channel.slice('session:'.length);
        const session = backend.repo.getSessionById(sessionId);
        if (!session) return false;
        if (session.traineeId === principal.userId) return true;
        if (principal.role === 'instructor') {
          if (!session.cohortId) return true;
          const cohort = backend.repo.getCohortById(session.cohortId);
          return Boolean(cohort && cohort.instructorId === principal.userId);
        }
        return false;
      }
      if (channel.startsWith('cohort:')) {
        const cohortId = channel.slice('cohort:'.length);
        return backend.repo.isUserInCohort(cohortId, principal.userId);
      }
      return false;
    },
    '/ws/training'
  );

  // Periodic background timer sweep for active non-terminal sessions
  const timerSweep = setInterval(async () => {
    try {
      const active = backend.repo.listSessions({ page: 1, pageSize: 50 });
      for (const s of active.items) {
        if (s.currentStage !== 'COMPLETED' && s.currentStage !== 'ABORTED') {
          await backend.simulationService.checkAndEmitTimers(
            {
              userId: s.traineeId,
              email: '',
              displayName: 'TimerSweep',
              role: 'admin',
            },
            s.id
          );
        }
      }
    } catch (err) {
      console.error('Background timer sweep error:', err);
    }
  }, 15000);
  timerSweep.unref();

  const shutdown = async () => {
    clearInterval(timerSweep);
    await backend.close();
    server.close(() => process.exit(0));
  };
  process.on('SIGINT', () => void shutdown());
  process.on('SIGTERM', () => void shutdown());

  server.listen(port, '0.0.0.0', () => {
    console.log(`Atelier Patisserie & Baking Pro server listening on http://0.0.0.0:${port}`);
  });
}

void startServer();
