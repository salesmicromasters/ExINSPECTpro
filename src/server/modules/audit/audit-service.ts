/**
 * NexusFM AI — Append-Only Hash-Chained Audit Service (Server-Only)
 *
 * Every state mutation writes a row to `audit_logs` chained to the previous
 * entry's SHA-256 hash. Updates/deletes are blocked by PostgreSQL trigger
 * `trg_audit_logs_no_update`.
 */

import type { PoolClient } from "pg";
import { query } from "@/lib/db/pool";
import { computeAuditEntryHash } from "@/lib/auth/crypto";

export interface AuditEventInput {
  enterpriseId?: string | null;
  actorUserId?: string | null;
  actorName: string;
  actorRole: string;
  action: string;
  entityType: string;
  entityId: string;
  details: string;
  diffJson?: Record<string, unknown> | null;
  ipAddress?: string | null;
}

export async function recordAuditEvent(
  event: AuditEventInput,
  client?: PoolClient
): Promise<{ id: string; entryHash: string }> {
  const exec = client ? client.query.bind(client) : query;

  // Serialize hash-chain tail reads per transaction when client is provided.
  const tail = await exec<{ entry_hash: string }>(
    "SELECT entry_hash FROM audit_logs ORDER BY id DESC LIMIT 1"
  );
  const prevHash = tail.rows[0]?.entry_hash ?? "GENESIS";
  const occurredAt = new Date().toISOString();

  const entryHash = computeAuditEntryHash(prevHash, {
    occurredAt,
    actorName: event.actorName,
    actorRole: event.actorRole,
    action: event.action,
    entityType: event.entityType,
    entityId: event.entityId,
    details: event.details,
  });

  const inserted = await exec<{ id: string; entry_hash: string }>(
    `INSERT INTO audit_logs (
      enterprise_id, occurred_at, actor_user_id, actor_name, actor_role,
      action, entity_type, entity_id, details, diff_json, ip_address,
      prev_hash, entry_hash
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
    RETURNING id::text, entry_hash`,
    [
      event.enterpriseId ?? null,
      occurredAt,
      event.actorUserId ?? null,
      event.actorName,
      event.actorRole,
      event.action,
      event.entityType,
      event.entityId,
      event.details,
      event.diffJson ? JSON.stringify(event.diffJson) : null,
      event.ipAddress ?? null,
      prevHash,
      entryHash,
    ]
  );

  return {
    id: inserted.rows[0].id,
    entryHash: inserted.rows[0].entry_hash,
  };
}
