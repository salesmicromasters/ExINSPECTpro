/**
 * NexusFM AI — Server-Side Session Management (PostgreSQL-backed)
 * Stores only SHA-256 hashes of session tokens in `auth_sessions`.
 */

import { cookies } from "next/headers";
import { query } from "@/lib/db/pool";
import { generateSessionToken, sha256Hex } from "@/lib/auth/crypto";

export const SESSION_COOKIE_NAME = "nexusfm_session";
const SESSION_TTL_HOURS = 12;

export interface AuthenticatedSession {
  sessionId: string;
  userId: string;
  enterpriseId: string;
  email: string;
  fullName: string;
  roleCode: string;
  roleName: string;
  permissions: string[];
  departmentId: string | null;
  impersonatedBy: string | null;
}

export async function createSession(params: {
  userId: string;
  activeRoleCode: string;
  impersonatedBy?: string | null;
  ipAddress?: string | null;
  userAgent?: string | null;
}): Promise<{ token: string; expiresAt: Date }> {
  const { token, tokenHash } = generateSessionToken();
  const expiresAt = new Date(Date.now() + SESSION_TTL_HOURS * 60 * 60 * 1000);

  await query(
    `INSERT INTO auth_sessions (
      user_id, token_hash, active_role_code, impersonated_by,
      ip_address, user_agent, expires_at
    ) VALUES ($1,$2,$3,$4,$5,$6,$7)`,
    [
      params.userId,
      tokenHash,
      params.activeRoleCode,
      params.impersonatedBy ?? null,
      params.ipAddress ?? null,
      params.userAgent ?? null,
      expiresAt.toISOString(),
    ]
  );

  return { token, expiresAt };
}

export async function revokeSessionByToken(rawToken: string): Promise<void> {
  const tokenHash = sha256Hex(rawToken);
  await query(
    `UPDATE auth_sessions SET revoked_at = now()
     WHERE token_hash = $1 AND revoked_at IS NULL`,
    [tokenHash]
  );
}

export async function getSessionFromToken(
  rawToken: string
): Promise<AuthenticatedSession | null> {
  if (!rawToken) return null;
  const tokenHash = sha256Hex(rawToken);

  const res = await query<{
    session_id: string;
    user_id: string;
    enterprise_id: string;
    email: string;
    full_name: string;
    department_id: string | null;
    active_role_code: string;
    impersonated_by: string | null;
    role_name: string;
    permissions: string[];
  }>(
    `SELECT
       s.id AS session_id,
       u.id AS user_id,
       u.enterprise_id,
       u.email,
       u.full_name,
       u.department_id,
       s.active_role_code,
       s.impersonated_by,
       r.name AS role_name,
       r.permissions
     FROM auth_sessions s
     INNER JOIN users u ON u.id = s.user_id AND u.is_active = true
     INNER JOIN roles r ON r.enterprise_id = u.enterprise_id AND r.code = s.active_role_code
     WHERE s.token_hash = $1
       AND s.revoked_at IS NULL
       AND s.expires_at > now()
     LIMIT 1`,
    [tokenHash]
  );

  const row = res.rows[0];
  if (!row) return null;

  return {
    sessionId: row.session_id,
    userId: row.user_id,
    enterpriseId: row.enterprise_id,
    email: row.email,
    fullName: row.full_name,
    roleCode: row.active_role_code,
    roleName: row.role_name,
    permissions: row.permissions ?? [],
    departmentId: row.department_id,
    impersonatedBy: row.impersonated_by,
  };
}

export async function getCurrentSession(): Promise<AuthenticatedSession | null> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!rawToken) return null;
  return getSessionFromToken(rawToken);
}

export function buildSessionCookieOptions(expiresAt: Date) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  };
}
