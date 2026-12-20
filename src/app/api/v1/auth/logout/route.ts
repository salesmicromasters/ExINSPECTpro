import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  getCurrentSession,
  revokeSessionByToken,
  SESSION_COOKIE_NAME,
} from "@/lib/auth/session";
import { recordAuditEvent } from "@/server/modules/audit/audit-service";

export async function POST() {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const session = await getCurrentSession();

  if (rawToken) {
    await revokeSessionByToken(rawToken);
  }

  if (session) {
    await recordAuditEvent({
      enterpriseId: session.enterpriseId,
      actorUserId: session.userId,
      actorName: session.fullName,
      actorRole: session.roleCode,
      action: "AUTH_LOGOUT",
      entityType: "user",
      entityId: session.userId,
      details: `Session revoked for ${session.email}`,
    });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return res;
}
