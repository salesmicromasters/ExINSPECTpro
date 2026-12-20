import { NextResponse } from "next/server";
import { query } from "@/lib/db/pool";

export const dynamic = "force-dynamic";

export async function GET() {
  const startedAt = Date.now();
  const aiEnabled = process.env.AI_ENABLED !== "false" && Boolean(process.env.GEMINI_API_KEY);

  try {
    const res = await query<{ now: string; db: string }>(
      "SELECT now()::text AS now, current_database() AS db"
    );
    const row = res.rows[0];
    return NextResponse.json(
      {
        status: "ok",
        database: {
          connected: true,
          name: row?.db ?? "unknown",
          latencyMs: Date.now() - startedAt,
          serverTime: row?.now ?? null,
        },
        ai: {
          enabled: aiEnabled,
          fallbackMode: aiEnabled ? "standby" : "active",
        },
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[health] database check failed:", err);
    return NextResponse.json(
      {
        status: "degraded",
        database: {
          connected: false,
          latencyMs: Date.now() - startedAt,
          error: "Database unreachable",
        },
        ai: {
          enabled: aiEnabled,
          fallbackMode: "active",
        },
      },
      { status: 503 }
    );
  }
}
