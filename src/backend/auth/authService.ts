import crypto from 'node:crypto';
import { initializeApp, getApps, getApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import firebaseConfig from '../../../firebase-applet-config.json';
import { Clock } from '../domain/clock.ts';
import { BakeryRepository } from '../repositories/bakeryRepository.ts';
import { AppError, PublicUser, UserRecord, UserRole } from '../types/domain.ts';

const adminApp = getApps().length
  ? getApp()
  : initializeApp({
      projectId: firebaseConfig.projectId,
    });
const adminAuth = getAuth(adminApp);

const FALLBACK_RUNTIME_SECRET = crypto.randomBytes(32).toString('hex');

function getSigningSecret(): string {
  const configured = process.env['AUTH_TOKEN_SECRET'];
  return configured && configured.length >= 16 ? configured : FALLBACK_RUNTIME_SECRET;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, expectedHex] = storedHash.split(':');
  if (!salt || !expectedHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export interface SignedTokenClaims {
  sub: string;
  role: UserRole;
  email: string;
  iat: number;
  exp: number;
}

export interface AuthPrincipal {
  userId: string;
  email: string;
  displayName: string;
  role: UserRole;
}

export class AuthService {
  constructor(
    private readonly repo: BakeryRepository,
    private readonly clock: Clock
  ) {}

  issueBearerToken(user: Pick<UserRecord, 'id' | 'role' | 'email'>, ttlSeconds = 86400): string {
    const nowSec = Math.floor(this.clock.nowMs() / 1000);
    const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
    const payload: SignedTokenClaims = {
      sub: user.id,
      role: user.role,
      email: user.email,
      iat: nowSec,
      exp: nowSec + ttlSeconds,
    };
    const encodedPayload = Buffer.from(JSON.stringify(payload)).toString('base64url');
    const signingInput = `${header}.${encodedPayload}`;
    const signature = crypto
      .createHmac('sha256', getSigningSecret())
      .update(signingInput)
      .digest('base64url');
    return `${signingInput}.${signature}`;
  }

  private verifySignedToken(token: string): SignedTokenClaims | null {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const [header, payloadB64, sig] = parts;
    const signingInput = `${header}.${payloadB64}`;
    const expectedSig = crypto
      .createHmac('sha256', getSigningSecret())
      .update(signingInput)
      .digest('base64url');

    const sigBuf = Buffer.from(sig);
    const expBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
      return null;
    }

    try {
      const claims = JSON.parse(
        Buffer.from(payloadB64, 'base64url').toString('utf8')
      ) as SignedTokenClaims;
      const nowSec = Math.floor(this.clock.nowMs() / 1000);
      if (!claims.sub || !claims.exp || claims.exp < nowSec) {
        return null;
      }
      return claims;
    } catch {
      return null;
    }
  }

  async verifyBearerToken(token: string): Promise<AuthPrincipal | null> {
    if (!token) return null;

    // 1. Try native backend HMAC bearer token
    const claims = this.verifySignedToken(token);
    if (claims) {
      const user = this.repo.getUserById(claims.sub);
      if (!user) return null;
      return {
        userId: user.id,
        email: user.email,
        displayName: user.displayName,
        role: user.role,
      };
    }

    // 2. Fallback to Firebase ID Token verification (zero IAM needed)
    try {
      const decoded = await adminAuth.verifyIdToken(token);
      let user = this.repo.getUserByFirebaseUid(decoded.uid);
      if (!user && decoded.email) {
        user = this.repo.getUserByEmail(decoded.email);
      }
      if (!user) {
        const nowIso = this.clock.toIso();
        const newUser: UserRecord = {
          id: `usr_${crypto.randomUUID().replace(/-/g, '').slice(0, 12)}`,
          email: (decoded.email ?? `${decoded.uid}@firebase.local`).toLowerCase(),
          displayName: decoded.name ?? decoded.email ?? 'Pastry Trainee',
          role: 'trainee',
          firebaseUid: decoded.uid,
          passwordHash: null,
          createdAt: nowIso,
          updatedAt: nowIso,
        };
        this.repo.createUser(newUser);
        user = newUser;
      }
      return {
        userId: user.id,
        email: user.email,
        displayName: user.displayName,
        role: user.role,
      };
    } catch {
      return null;
    }
  }

  registerTrainee(input: {
    email: string;
    password: string;
    displayName: string;
  }): { user: PublicUser; accessToken: string } {
    const existing = this.repo.getUserByEmail(input.email);
    if (existing) {
      throw new AppError(409, 'CONFLICT', `An account with email "${input.email}" already exists.`);
    }
    const nowIso = this.clock.toIso();
    const record: UserRecord = {
      id: `usr_${crypto.randomUUID().replace(/-/g, '').slice(0, 12)}`,
      email: input.email.toLowerCase().trim(),
      displayName: input.displayName.trim(),
      role: 'trainee',
      firebaseUid: null,
      passwordHash: hashPassword(input.password),
      createdAt: nowIso,
      updatedAt: nowIso,
    };
    const user = this.repo.createUser(record);
    const accessToken = this.issueBearerToken(record);
    return { user, accessToken };
  }

  /**
   * One-time admin bootstrap claim:
   * - If ADMIN_BOOTSTRAP_PASSCODE env var is set, requires matching passcode.
   * - If unset, allows claiming the very first admin account once and locks afterwards.
   */
  bootstrapAdmin(input: {
    email: string;
    password: string;
    displayName: string;
    passcode?: string;
  }): { user: PublicUser; accessToken: string } {
    const envPasscode = process.env['ADMIN_BOOTSTRAP_PASSCODE'];
    if (envPasscode && envPasscode.length > 0) {
      if (input.passcode !== envPasscode) {
        throw new AppError(403, 'FORBIDDEN', 'Invalid admin bootstrap passcode.');
      }
    } else if (this.repo.hasAnyAdmin()) {
      throw new AppError(
        403,
        'FORBIDDEN',
        'An admin account has already been claimed. Ask an existing admin to promote additional accounts.'
      );
    }

    const existing = this.repo.getUserByEmail(input.email);
    if (existing) {
      throw new AppError(409, 'CONFLICT', `An account with email "${input.email}" already exists.`);
    }

    const nowIso = this.clock.toIso();
    const record: UserRecord = {
      id: `usr_${crypto.randomUUID().replace(/-/g, '').slice(0, 12)}`,
      email: input.email.toLowerCase().trim(),
      displayName: input.displayName.trim(),
      role: 'admin',
      firebaseUid: null,
      passwordHash: hashPassword(input.password),
      createdAt: nowIso,
      updatedAt: nowIso,
    };
    const user = this.repo.createUser(record);
    const accessToken = this.issueBearerToken(record);
    return { user, accessToken };
  }

  loginWithPassword(email: string, password: string): {
    user: PublicUser;
    accessToken: string;
  } {
    const user = this.repo.getUserByEmail(email);
    if (!user || !user.passwordHash || !verifyPassword(password, user.passwordHash)) {
      throw new AppError(401, 'UNAUTHORIZED', 'Invalid email or password.');
    }
    return {
      user: {
        id: user.id,
        email: user.email,
        displayName: user.displayName,
        role: user.role,
        createdAt: user.createdAt,
      },
      accessToken: this.issueBearerToken(user),
    };
  }

  createInstructorOrAdminAccount(
    actor: AuthPrincipal,
    input: { email: string; password: string; displayName: string; role: UserRole }
  ): PublicUser {
    if (actor.role !== 'admin') {
      throw new AppError(403, 'FORBIDDEN', 'Only admins can create instructor or admin accounts.');
    }
    const existing = this.repo.getUserByEmail(input.email);
    if (existing) {
      throw new AppError(409, 'CONFLICT', `Account "${input.email}" already exists.`);
    }
    const nowIso = this.clock.toIso();
    const record: UserRecord = {
      id: `usr_${crypto.randomUUID().replace(/-/g, '').slice(0, 12)}`,
      email: input.email.toLowerCase().trim(),
      displayName: input.displayName.trim(),
      role: input.role,
      firebaseUid: null,
      passwordHash: hashPassword(input.password),
      createdAt: nowIso,
      updatedAt: nowIso,
    };
    const created = this.repo.createUser(record);
    this.repo.insertAuditLog({
      id: `aud_${crypto.randomUUID().slice(0, 12)}`,
      actorUserId: actor.userId,
      actorRole: actor.role,
      action: 'USER_CREATED_BY_ADMIN',
      entityType: 'user',
      entityId: created.id,
      details: { role: input.role, email: created.email },
      createdAt: nowIso,
    });
    return created;
  }

  updateRole(actor: AuthPrincipal, targetUserId: string, role: UserRole): PublicUser {
    if (actor.role !== 'admin') {
      throw new AppError(403, 'FORBIDDEN', 'Only admins can modify user roles.');
    }
    const nowIso = this.clock.toIso();
    const updated = this.repo.updateUserRole(targetUserId, role, nowIso);
    this.repo.insertAuditLog({
      id: `aud_${crypto.randomUUID().slice(0, 12)}`,
      actorUserId: actor.userId,
      actorRole: actor.role,
      action: 'USER_ROLE_UPDATED',
      entityType: 'user',
      entityId: targetUserId,
      details: { newRole: role },
      createdAt: nowIso,
    });
    return updated;
  }
}
