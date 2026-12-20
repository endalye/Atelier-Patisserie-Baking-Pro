import crypto from 'node:crypto';
import type { IncomingMessage } from 'node:http';
import type { ServerResponse } from 'node:http';
import { WebSocketServer, WebSocket } from 'ws';
import {
  RealtimeEventEnvelope,
  RealtimeEventType,
  UserRole,
} from '../types/domain.ts';

export type BrokerHandler = (message: string) => void;

/**
 * Redis-compatible Pub/Sub & TTL Store interface so single-node deployments
 * run cleanly in-memory and multi-node deployments can swap in ioredis.
 */
export interface RealtimeBroker {
  publish(channel: string, event: RealtimeEventEnvelope): Promise<void>;
  subscribe(channel: string, handler: BrokerHandler): () => void;
  setWithTtl(key: string, value: string, ttlSeconds: number): Promise<void>;
  get(key: string): Promise<string | null>;
}

export class InMemoryRedisBroker implements RealtimeBroker {
  private readonly channels = new Map<string, Set<BrokerHandler>>();
  private readonly kv = new Map<string, { value: string; expiresAtMs: number }>();

  async publish(channel: string, event: RealtimeEventEnvelope): Promise<void> {
    const subs = this.channels.get(channel);
    if (!subs || subs.size === 0) return;
    const serialized = JSON.stringify(event);
    for (const handler of subs) {
      handler(serialized);
    }
  }

  subscribe(channel: string, handler: BrokerHandler): () => void {
    let set = this.channels.get(channel);
    if (!set) {
      set = new Set();
      this.channels.set(channel, set);
    }
    set.add(handler);
    return () => {
      const current = this.channels.get(channel);
      if (!current) return;
      current.delete(handler);
      if (current.size === 0) this.channels.delete(channel);
    };
  }

  async setWithTtl(key: string, value: string, ttlSeconds: number): Promise<void> {
    this.kv.set(key, {
      value,
      expiresAtMs: Date.now() + ttlSeconds * 1000,
    });
  }

  async get(key: string): Promise<string | null> {
    const entry = this.kv.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expiresAtMs) {
      this.kv.delete(key);
      return null;
    }
    return entry.value;
  }
}

export interface WsAuthenticatedPrincipal {
  userId: string;
  role: UserRole;
}

export type WsAuthResolver = (
  token: string
) => Promise<WsAuthenticatedPrincipal | null>;

export type WsRoomAccessChecker = (
  principal: WsAuthenticatedPrincipal,
  channel: string
) => Promise<boolean>;

interface ClientSocketMeta {
  ws: WebSocket;
  principal: WsAuthenticatedPrincipal;
  unsubscribers: Map<string, () => void>;
}

export class TrainingRealtimeHub {
  private wss: WebSocketServer | null = null;
  private readonly clients = new Set<ClientSocketMeta>();
  private readonly sseStreams = new Map<string, Set<ServerResponse>>();

  constructor(private readonly broker: RealtimeBroker) {}

  attachWebSocketServer(
    server: import('node:http').Server,
    verifyToken: WsAuthResolver,
    canAccessChannel: WsRoomAccessChecker,
    wsPath = '/ws/training'
  ): WebSocketServer {
    const wss = new WebSocketServer({ noServer: true });
    this.wss = wss;

    server.on('upgrade', async (req: IncomingMessage, socket, head) => {
      try {
        const reqUrl = new URL(req.url ?? '/', 'http://localhost');
        if (reqUrl.pathname !== wsPath) {
          return;
        }

        const authHeader = req.headers.authorization;
        const tokenFromHeader =
          typeof authHeader === 'string' && authHeader.startsWith('Bearer ')
            ? authHeader.slice('Bearer '.length).trim()
            : '';
        const tokenFromQuery = reqUrl.searchParams.get('token') ?? '';
        const token = tokenFromHeader || tokenFromQuery;

        if (!token) {
          socket.write('HTTP/1.1 401 Unauthorized\r\n\r\n');
          socket.destroy();
          return;
        }

        const principal = await verifyToken(token);
        if (!principal) {
          socket.write('HTTP/1.1 401 Unauthorized\r\n\r\n');
          socket.destroy();
          return;
        }

        wss.handleUpgrade(req, socket, head, (ws) => {
          wss.emit('connection', ws, req, principal);
        });
      } catch {
        socket.destroy();
      }
    });

    wss.on(
      'connection',
      async (
        ws: WebSocket,
        req: IncomingMessage,
        principal: WsAuthenticatedPrincipal
      ) => {
        const meta: ClientSocketMeta = {
          ws,
          principal,
          unsubscribers: new Map(),
        };
        this.clients.add(meta);

        const reqUrl = new URL(req.url ?? '/', 'http://localhost');
        const initialSessionId = reqUrl.searchParams.get('sessionId');
        const initialCohortId = reqUrl.searchParams.get('cohortId');

        if (initialSessionId) {
          await this.subscribeClientToChannel(
            meta,
            `session:${initialSessionId}`,
            canAccessChannel
          );
        }
        if (initialCohortId) {
          await this.subscribeClientToChannel(
            meta,
            `cohort:${initialCohortId}`,
            canAccessChannel
          );
        }

        ws.on('message', async (raw) => {
          try {
            const parsed = JSON.parse(raw.toString()) as {
              action?: 'subscribe' | 'unsubscribe' | 'ping';
              channel?: string;
            };
            if (parsed.action === 'ping') {
              ws.send(JSON.stringify({ type: 'pong', timestamp: new Date().toISOString() }));
              return;
            }
            if (parsed.action === 'subscribe' && parsed.channel) {
              await this.subscribeClientToChannel(meta, parsed.channel, canAccessChannel);
            } else if (parsed.action === 'unsubscribe' && parsed.channel) {
              const unsub = meta.unsubscribers.get(parsed.channel);
              if (unsub) {
                unsub();
                meta.unsubscribers.delete(parsed.channel);
              }
            }
          } catch {
            ws.send(
              JSON.stringify({
                ok: false,
                error: { code: 'VALIDATION_ERROR', message: 'Invalid WebSocket message format.' },
              })
            );
          }
        });

        ws.on('close', () => {
          for (const unsub of meta.unsubscribers.values()) {
            unsub();
          }
          meta.unsubscribers.clear();
          this.clients.delete(meta);
        });
      }
    );

    return wss;
  }

  private async subscribeClientToChannel(
    meta: ClientSocketMeta,
    channel: string,
    canAccessChannel: WsRoomAccessChecker
  ): Promise<void> {
    if (meta.unsubscribers.has(channel)) return;
    const allowed = await canAccessChannel(meta.principal, channel);
    if (!allowed) {
      meta.ws.send(
        JSON.stringify({
          ok: false,
          error: {
            code: 'FORBIDDEN',
            message: `Access denied for channel "${channel}".`,
          },
        })
      );
      return;
    }

    const unsub = this.broker.subscribe(channel, (serialized) => {
      if (meta.ws.readyState === WebSocket.OPEN) {
        meta.ws.send(serialized);
      }
    });
    meta.unsubscribers.set(channel, unsub);

    const ack: RealtimeEventEnvelope = {
      eventId: `evt_${crypto.randomUUID().slice(0, 12)}`,
      type: 'session.subscribed',
      timestamp: new Date().toISOString(),
      payload: { channel },
    };
    if (meta.ws.readyState === WebSocket.OPEN) {
      meta.ws.send(JSON.stringify(ack));
    }
  }

  addSseSubscriber(sessionId: string, res: ServerResponse): () => void {
    const channel = `session:${sessionId}`;
    let streams = this.sseStreams.get(channel);
    if (!streams) {
      streams = new Set();
      this.sseStreams.set(channel, streams);
    }
    streams.add(res);

    const unsubBroker = this.broker.subscribe(channel, (serialized) => {
      if (!res.writableEnded) {
        res.write(`data: ${serialized}\n\n`);
      }
    });

    return () => {
      unsubBroker();
      const set = this.sseStreams.get(channel);
      if (!set) return;
      set.delete(res);
      if (set.size === 0) this.sseStreams.delete(channel);
    };
  }

  async emitSessionEvent<T extends Record<string, unknown>>(
    sessionId: string,
    cohortId: string | null,
    type: RealtimeEventType,
    payload: T,
    timestamp = new Date().toISOString()
  ): Promise<RealtimeEventEnvelope<T>> {
    const event: RealtimeEventEnvelope<T> = {
      eventId: `evt_${crypto.randomUUID().replace(/-/g, '').slice(0, 12)}`,
      type,
      sessionId,
      ...(cohortId ? { cohortId } : {}),
      timestamp,
      payload,
    };

    await this.broker.publish(`session:${sessionId}`, event);
    if (cohortId) {
      await this.broker.publish(`cohort:${cohortId}`, event);
    }
    return event;
  }

  async close(): Promise<void> {
    for (const meta of this.clients) {
      for (const unsub of meta.unsubscribers.values()) unsub();
      meta.ws.close();
    }
    this.clients.clear();
    if (this.wss) {
      await new Promise<void>((resolve) => this.wss!.close(() => resolve()));
      this.wss = null;
    }
  }
}
