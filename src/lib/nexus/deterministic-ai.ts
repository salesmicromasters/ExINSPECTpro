/**
 * NexusFM AI — Deterministic Intelligence Fallback Engine
 *
 * Ensures core Operational Intelligence (deduplication, priority scoring,
 * routine maintenance guidance) keeps running reliably when Gemini / LLM
 * services are unavailable, rate-limited, or disabled.
 */

import type { Criticality } from "./types";

export interface RawOperationalSignal {
  siteId: string;
  assetId?: string;
  eventType: string;
  severity: "critical" | "high" | "medium" | "low" | "info";
  assetCriticality?: Criticality;
  isSafetyCritical?: boolean;
  repeatedInLast24h?: number;
  message: string;
}

export interface ScoredAlertResult {
  fingerprint: string;
  priorityScore: number; // 0-100
  recommendedActionType: string;
  recommendedResponseMinutes: number;
  rationale: string;
  modelId: "deterministic-rules-v1";
}

const SEVERITY_BASE: Record<RawOperationalSignal["severity"], number> = {
  critical: 65,
  high: 45,
  medium: 25,
  low: 10,
  info: 5,
};

const CRITICALITY_BONUS: Record<Criticality, number> = {
  critical: 25,
  high: 15,
  medium: 8,
  low: 0,
};

/**
 * Computes a stable deduplication fingerprint for alert storm suppression.
 */
export function buildAlertFingerprint(signal: RawOperationalSignal): string {
  const parts = [
    signal.siteId.trim().toLowerCase(),
    (signal.assetId ?? "site-level").trim().toLowerCase(),
    signal.eventType.trim().toLowerCase(),
  ];
  return parts.join("::");
}

/**
 * Pure statistical / rule-based priority score (0-100).
 * Always runs BEFORE calling any LLM (cheaper, deterministic, explainable).
 */
export function scoreOperationalSignal(signal: RawOperationalSignal): ScoredAlertResult {
  const base = SEVERITY_BASE[signal.severity];
  const critBonus = CRITICALITY_BONUS[signal.assetCriticality ?? "medium"];
  const safetyBonus = signal.isSafetyCritical ? 15 : 0;
  const repeatBonus = Math.min(15, (signal.repeatedInLast24h ?? 0) * 5);

  const priorityScore = Math.min(100, base + critBonus + safetyBonus + repeatBonus);

  let recommendedResponseMinutes = 1440;
  let recommendedActionType = "recommend_maintenance";

  if (priorityScore >= 85 || signal.isSafetyCritical) {
    recommendedResponseMinutes = 15;
    recommendedActionType = "escalate_sla_breach";
  } else if (priorityScore >= 60) {
    recommendedResponseMinutes = 60;
    recommendedActionType = "create_routine_work_order";
  } else if (priorityScore >= 35) {
    recommendedResponseMinutes = 240;
    recommendedActionType = "create_routine_work_order";
  }

  return {
    fingerprint: buildAlertFingerprint(signal),
    priorityScore,
    recommendedActionType,
    recommendedResponseMinutes,
    rationale: `Rule score=${priorityScore} (severity:${base} + criticality:${critBonus} + safety:${safetyBonus} + repeats:${repeatBonus}).`,
    modelId: "deterministic-rules-v1",
  };
}

/**
 * Wraps untrusted external text (ticket descriptions, sensor payloads, OCR)
 * in clear delimiters before passing into any LLM prompt to mitigate prompt injection.
 */
export function delimitUntrustedContext(label: string, text: string): string {
  const sanitized = text.replace(/<\/?untrusted_data[^>]*>/gi, "[redacted-tag]");
  return `<untrusted_data label="${label}">\n${sanitized}\n</untrusted_data>`;
}
