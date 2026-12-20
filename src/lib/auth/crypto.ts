/**
 * NexusFM AI — Server-side Auth Crypto Primitives (Zero External Dependencies)
 * Uses Node.js built-in `crypto` (scrypt + timingSafeEqual + SHA-256).
 * Intended strictly for server runtime (Route Handlers / Server Actions).
 */

import { randomBytes, scryptSync, timingSafeEqual, createHash } from "node:crypto";

const SCRYPT_KEYLEN = 64;

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, SCRYPT_KEYLEN).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  const keyBuf = Buffer.from(keyHex, "hex");
  const derivedBuf = scryptSync(password, salt, keyBuf.length);
  if (keyBuf.length !== derivedBuf.length) return false;
  return timingSafeEqual(keyBuf, derivedBuf);
}

export function generateSessionToken(): { token: string; tokenHash: string } {
  const token = randomBytes(32).toString("base64url");
  return { token, tokenHash: sha256Hex(token) };
}

export function sha256Hex(input: string): string {
  return createHash("sha256").update(input, "utf8").digest("hex");
}

/**
 * Computes tamper-evident hash-chain entry for append-only audit_logs.
 */
export function computeAuditEntryHash(
  prevHash: string,
  payload: {
    occurredAt: string;
    actorName: string;
    actorRole: string;
    action: string;
    entityType: string;
    entityId: string;
    details: string;
  }
): string {
  const canonical = JSON.stringify([
    prevHash,
    payload.occurredAt,
    payload.actorName,
    payload.actorRole,
    payload.action,
    payload.entityType,
    payload.entityId,
    payload.details,
  ]);
  return sha256Hex(canonical);
}
