/**
 * NexusFM AI — Server-Side RBAC & Separation of Duties (SoD) Guards
 * Never trust client-supplied userName / userRole headers or body fields.
 */

import { NextResponse } from "next/server";
import { getCurrentSession, type AuthenticatedSession } from "@/lib/auth/session";

export function hasServerPermission(
  session: AuthenticatedSession,
  permission: string
): boolean {
  return (
    session.permissions.includes("full-access") ||
    session.permissions.includes(permission)
  );
}

export interface AuthGuardSuccess {
  ok: true;
  session: AuthenticatedSession;
}

export interface AuthGuardFailure {
  ok: false;
  response: NextResponse;
}

export async function requireAuth(
  requiredPermission?: string
): Promise<AuthGuardSuccess | AuthGuardFailure> {
  const session = await getCurrentSession();
  if (!session) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      ),
    };
  }

  if (requiredPermission && !hasServerPermission(session, requiredPermission)) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: `Forbidden: missing permission '${requiredPermission}'` },
        { status: 403 }
      ),
    };
  }

  return { ok: true, session };
}

/**
 * Enforces Separation of Duties: the creator/submitter of a high-risk record
 * cannot self-approve it unless explicit emergency admin override applies.
 */
export function checkSeparationOfDuties(params: {
  actorUserId: string;
  creatorUserId: string | null | undefined;
  actorRoleCode: string;
}): { allowed: boolean; reason?: string } {
  if (
    params.creatorUserId &&
    params.actorUserId === params.creatorUserId &&
    params.actorRoleCode !== "admin"
  ) {
    return {
      allowed: false,
      reason:
        "Separation of Duties violation: creator cannot self-approve this record.",
    };
  }
  return { allowed: true };
}
