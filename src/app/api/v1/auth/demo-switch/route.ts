import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { query } from "@/lib/db/pool";
import {
  createSession,
  buildSessionCookieOptions,
  SESSION_COOKIE_NAME,
} from "@/lib/auth/session";
import { recordAuditEvent } from "@/server/modules/audit/audit-service";

const demoSwitchSchema = z.object({
  roleCode: z.string().min(1),
});

/**
 * Strictly gated local-development persona switcher.
 * Disabled unconditionally in production unless AUTH_DEMO_MODE=true.
 */
export async function POST(req: NextRequest) {
  if (process.env.NODE_ENV === "production" || process.env.AUTH_DEMO_MODE !== "true") {
    return NextResponse.json(
      { error: "Demo persona switching is disabled in this environment." },
      { status: 403 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = demoSwitchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "roleCode is required" }, { status: 400 });
  }

  const resUser = await query<{
    id: string;
    enterprise_id: string;
    email: string;
    full_name: string;
    role_code: string;
    role_name: string;
  }>(
    `SELECT u.id, u.enterprise_id, u.email, u.full_name, r.code AS role_code, r.name AS role_name
     FROM users u
     INNER JOIN user_roles ur ON ur.user_id = u.id
     INNER JOIN roles r ON r.id = ur.role_id
     WHERE r.code = $1 AND u.is_active = true
     LIMIT 1`,
    [parsed.data.roleCode]
  );

  const user = resUser.rows[0];
  if (!user) {
    return NextResponse.json(
      { error: `No seeded user found for role '${parsed.data.roleCode}'` },
      { status: 404 }
    );
  }

  const { token, expiresAt } = await createSession({
    userId: user.id,
    activeRoleCode: user.role_code,
    ipAddress: req.headers.get("x-forwarded-for") ?? "local-demo",
    userAgent: req.headers.get("user-agent") ?? null,
  });

  await recordAuditEvent({
    enterpriseId: user.enterprise_id,
    actorUserId: user.id,
    actorName: user.full_name,
    actorRole: user.role_code,
    action: "AUTH_DEMO_SWITCH",
    entityType: "user",
    entityId: user.id,
    details: `Local dev demo persona switched to ${user.role_code} (${user.email})`,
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
