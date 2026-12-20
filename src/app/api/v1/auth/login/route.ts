import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { query } from "@/lib/db/pool";
import { verifyPassword } from "@/lib/auth/crypto";
import {
  createSession,
  buildSessionCookieOptions,
  SESSION_COOKIE_NAME,
} from "@/lib/auth/session";
import { recordAuditEvent } from "@/server/modules/audit/audit-service";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Valid email and password are required" },
      { status: 400 }
    );
  }

  const email = parsed.data.email.trim().toLowerCase();
  const userRes = await query<{
    id: string;
    enterprise_id: string;
    email: string;
    full_name: string;
    password_hash: string | null;
    is_active: boolean;
    role_code: string | null;
    role_name: string | null;
  }>(
    `SELECT
       u.id, u.enterprise_id, u.email, u.full_name, u.password_hash, u.is_active,
       r.code AS role_code, r.name AS role_name
     FROM users u
     LEFT JOIN user_roles ur ON ur.user_id = u.id
     LEFT JOIN roles r ON r.id = ur.role_id
     WHERE lower(u.email) = $1
     ORDER BY ur.assigned_at ASC
     LIMIT 1`,
    [email]
  );

  const user = userRes.rows[0];
  if (
    !user ||
    !user.is_active ||
    !user.password_hash ||
    !user.role_code ||
    !verifyPassword(parsed.data.password, user.password_hash)
  ) {
    return NextResponse.json(
      { error: "Invalid credentials" },
      { status: 401 }
    );
  }

  const ipAddress = req.headers.get("x-forwarded-for") ?? "local";
  const userAgent = req.headers.get("user-agent") ?? null;

  const { token, expiresAt } = await createSession({
    userId: user.id,
    activeRoleCode: user.role_code,
    ipAddress,
    userAgent,
  });

  await recordAuditEvent({
    enterpriseId: user.enterprise_id,
    actorUserId: user.id,
    actorName: user.full_name,
    actorRole: user.role_code,
    action: "AUTH_LOGIN",
    entityType: "user",
    entityId: user.id,
    details: `Authenticated session started for ${user.email}`,
    ipAddress,
  });

  const res = NextResponse.json({
    user: {
      id: user.id,
      email: user.email,
      fullName: user.full_name,
      roleCode: user.role_code,
      roleName: user.role_name,
    },
  });
  res.cookies.set(SESSION_COOKIE_NAME, token, buildSessionCookieOptions(expiresAt));
  return res;
}
