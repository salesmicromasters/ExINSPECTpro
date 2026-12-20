import { NextResponse } from "next/server";
import { getCurrentSession } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ authenticated: false, user: null }, { status: 401 });
  }

  return NextResponse.json({
    authenticated: true,
    user: {
      id: session.userId,
      enterpriseId: session.enterpriseId,
      email: session.email,
      fullName: session.fullName,
      roleCode: session.roleCode,
      roleName: session.roleName,
      permissions: session.permissions,
      departmentId: session.departmentId,
      impersonatedBy: session.impersonatedBy,
    },
  });
}
