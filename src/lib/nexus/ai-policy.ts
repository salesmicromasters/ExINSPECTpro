/**
 * NexusFM AI — L0–L5 AI Authority & Safety Policy Engine (DEC-003)
 *
 * Non-negotiable invariants:
 * 1. AI confidence MUST NEVER independently authorise an action.
 * 2. L5 actions (safety-critical physical control, security door/panel control,
 *    direct financial commitments) are unconditionally blocked from autonomous AI.
 * 3. L4 actions always require explicit human approval from an authorised role.
 * 4. L3 actions execute only when policy allows, evidence is present (if required),
 *    an idempotency key is provided, and daily execution limits are respected.
 */

import type { AIAuthorityLevel, RiskClass } from "./types";

export interface AIPolicyRule {
  actionType: string;
  riskClass: RiskClass;
  authorityLevel: AIAuthorityLevel;
  requiredPermission: string;
  approverRoleCode: string | null;
  requiresEvidence: boolean;
  maxDailyExecutions: number | null;
  isEnabled: boolean;
}

export interface AIActionRequest {
  actionType: string;
  actorPermissions: string[];
  evidenceRefs: string[];
  confidence?: number; // Informational ONLY — never used to bypass policy!
  idempotencyKey?: string;
  humanApprovedBy?: string | null;
  humanApproverRole?: string | null;
  dailyExecutionCount?: number;
  aiAvailable?: boolean;
}

export type AIActionDecision =
  | "allowed"
  | "requires_approval"
  | "blocked"
  | "fallback_used";

export interface AIActionEvaluation {
  actionType: string;
  authorityLevel: AIAuthorityLevel;
  riskClass: RiskClass;
  decision: AIActionDecision;
  reason: string;
  auditRequired: true;
  overrideAllowed: true;
}

/**
 * Default MVP Policy Matrix aligned with db/seed/0001_demo_enterprise.sql.
 */
export const DEFAULT_AI_POLICY_MATRIX: Record<string, AIPolicyRule> = {
  read_telemetry_summary: {
    actionType: "read_telemetry_summary",
    riskClass: "low",
    authorityLevel: "L0",
    requiredPermission: "view:dashboard",
    approverRoleCode: null,
    requiresEvidence: false,
    maxDailyExecutions: null,
    isEnabled: true,
  },
  recommend_maintenance: {
    actionType: "recommend_maintenance",
    riskClass: "low",
    authorityLevel: "L1",
    requiredPermission: "view:assets",
    approverRoleCode: null,
    requiresEvidence: true,
    maxDailyExecutions: null,
    isEnabled: true,
  },
  answer_knowledge_query: {
    actionType: "answer_knowledge_query",
    riskClass: "low",
    authorityLevel: "L1",
    requiredPermission: "view:dashboard",
    approverRoleCode: null,
    requiresEvidence: true,
    maxDailyExecutions: null,
    isEnabled: true,
  },
  draft_pm_plan_update: {
    actionType: "draft_pm_plan_update",
    riskClass: "medium",
    authorityLevel: "L2",
    requiredPermission: "create:maintenance",
    approverRoleCode: "facility-manager",
    requiresEvidence: true,
    maxDailyExecutions: 50,
    isEnabled: true,
  },
  deduplicate_alert: {
    actionType: "deduplicate_alert",
    riskClass: "low",
    authorityLevel: "L3",
    requiredPermission: "view:dashboard",
    approverRoleCode: null,
    requiresEvidence: true,
    maxDailyExecutions: 500,
    isEnabled: true,
  },
  create_routine_work_order: {
    actionType: "create_routine_work_order",
    riskClass: "low",
    authorityLevel: "L3",
    requiredPermission: "create:maintenance",
    approverRoleCode: null,
    requiresEvidence: true,
    maxDailyExecutions: 100,
    isEnabled: true,
  },
  route_low_risk_task: {
    actionType: "route_low_risk_task",
    riskClass: "low",
    authorityLevel: "L3",
    requiredPermission: "create:maintenance",
    approverRoleCode: null,
    requiresEvidence: true,
    maxDailyExecutions: 200,
    isEnabled: true,
  },
  escalate_sla_breach: {
    actionType: "escalate_sla_breach",
    riskClass: "medium",
    authorityLevel: "L3",
    requiredPermission: "view:dashboard",
    approverRoleCode: null,
    requiresEvidence: true,
    maxDailyExecutions: 100,
    isEnabled: true,
  },
  create_purchase_requisition: {
    actionType: "create_purchase_requisition",
    riskClass: "high",
    authorityLevel: "L4",
    requiredPermission: "create:procurement",
    approverRoleCode: "facility-manager",
    requiresEvidence: true,
    maxDailyExecutions: 20,
    isEnabled: true,
  },
  approve_vendor_dispatch_emergency: {
    actionType: "approve_vendor_dispatch_emergency",
    riskClass: "high",
    authorityLevel: "L4",
    requiredPermission: "approve:maintenance",
    approverRoleCode: "facility-manager",
    requiresEvidence: true,
    maxDailyExecutions: 20,
    isEnabled: true,
  },
  decommission_asset: {
    actionType: "decommission_asset",
    riskClass: "high",
    authorityLevel: "L4",
    requiredPermission: "edit:assets",
    approverRoleCode: "facility-manager",
    requiresEvidence: true,
    maxDailyExecutions: 10,
    isEnabled: true,
  },
  commit_financial_spend: {
    actionType: "commit_financial_spend",
    riskClass: "critical",
    authorityLevel: "L5",
    requiredPermission: "full-access",
    approverRoleCode: null,
    requiresEvidence: true,
    maxDailyExecutions: 0,
    isEnabled: true,
  },
  control_fire_safety_system: {
    actionType: "control_fire_safety_system",
    riskClass: "safety_critical",
    authorityLevel: "L5",
    requiredPermission: "full-access",
    approverRoleCode: null,
    requiresEvidence: true,
    maxDailyExecutions: 0,
    isEnabled: true,
  },
  control_hvac_physical_actuator: {
    actionType: "control_hvac_physical_actuator",
    riskClass: "safety_critical",
    authorityLevel: "L5",
    requiredPermission: "full-access",
    approverRoleCode: null,
    requiresEvidence: true,
    maxDailyExecutions: 0,
    isEnabled: true,
  },
  modify_access_control_doors: {
    actionType: "modify_access_control_doors",
    riskClass: "safety_critical",
    authorityLevel: "L5",
    requiredPermission: "full-access",
    approverRoleCode: null,
    requiresEvidence: true,
    maxDailyExecutions: 0,
    isEnabled: true,
  },
};

export function evaluateAIAction(
  request: AIActionRequest,
  matrix: Record<string, AIPolicyRule> = DEFAULT_AI_POLICY_MATRIX
): AIActionEvaluation {
  const policy = matrix[request.actionType];

  // Fail closed on unknown actions
  if (!policy) {
    return {
      actionType: request.actionType,
      authorityLevel: "L5",
      riskClass: "safety_critical",
      decision: "blocked",
      reason: `No policy registered for action '${request.actionType}'. Failing closed.`,
      auditRequired: true,
      overrideAllowed: true,
    };
  }

  // Disabled policy blocks execution
  if (!policy.isEnabled) {
    return {
      actionType: policy.actionType,
      authorityLevel: policy.authorityLevel,
      riskClass: policy.riskClass,
      decision: "blocked",
      reason: `Policy for '${policy.actionType}' is currently disabled.`,
      auditRequired: true,
      overrideAllowed: true,
    };
  }

  // Hard block L5 regardless of confidence, permissions, or approvals
  if (policy.authorityLevel === "L5" || policy.riskClass === "safety_critical") {
    return {
      actionType: policy.actionType,
      authorityLevel: "L5",
      riskClass: policy.riskClass,
      decision: "blocked",
      reason:
        "Safety-critical physical, security, and financial commitment actions (L5) are permanently outside autonomous AI authority (DEC-003).",
      auditRequired: true,
      overrideAllowed: true,
    };
  }

  // Check caller RBAC permission
  const hasPerm =
    request.actorPermissions.includes("full-access") ||
    request.actorPermissions.includes(policy.requiredPermission);
  if (!hasPerm) {
    return {
      actionType: policy.actionType,
      authorityLevel: policy.authorityLevel,
      riskClass: policy.riskClass,
      decision: "blocked",
      reason: `Missing required permission '${policy.requiredPermission}'.`,
      auditRequired: true,
      overrideAllowed: true,
    };
  }

  // Evidence check
  if (policy.requiresEvidence && request.evidenceRefs.length === 0) {
    return {
      actionType: policy.actionType,
      authorityLevel: policy.authorityLevel,
      riskClass: policy.riskClass,
      decision: "blocked",
      reason: "Evidence-grounded references are required for this AI action.",
      auditRequired: true,
      overrideAllowed: true,
    };
  }

  // Daily execution rate cap
  if (
    policy.maxDailyExecutions !== null &&
    typeof request.dailyExecutionCount === "number" &&
    request.dailyExecutionCount >= policy.maxDailyExecutions
  ) {
    return {
      actionType: policy.actionType,
      authorityLevel: policy.authorityLevel,
      riskClass: policy.riskClass,
      decision: "blocked",
      reason: `Daily execution cap (${policy.maxDailyExecutions}) reached for '${policy.actionType}'.`,
      auditRequired: true,
      overrideAllowed: true,
    };
  }

  // L0 / L1 are read-only / advisory
  if (policy.authorityLevel === "L0" || policy.authorityLevel === "L1") {
    return {
      actionType: policy.actionType,
      authorityLevel: policy.authorityLevel,
      riskClass: policy.riskClass,
      decision: request.aiAvailable === false ? "fallback_used" : "allowed",
      reason:
        request.aiAvailable === false
          ? "AI unavailable; deterministic fallback served."
          : "Read-only / advisory AI capability permitted.",
      auditRequired: true,
      overrideAllowed: true,
    };
  }

  // L2 always prepares draft for human review
  if (policy.authorityLevel === "L2") {
    return {
      actionType: policy.actionType,
      authorityLevel: policy.authorityLevel,
      riskClass: policy.riskClass,
      decision: "requires_approval",
      reason: "L2 action creates a reviewable draft only; human sign-off required before execution.",
      auditRequired: true,
      overrideAllowed: true,
    };
  }

  // L4 always requires explicit human approval — AI confidence is ignored!
  if (policy.authorityLevel === "L4") {
    const approvedByAllowedRole =
      Boolean(request.humanApprovedBy) &&
      (!policy.approverRoleCode ||
        request.humanApproverRole === policy.approverRoleCode ||
        request.humanApproverRole === "admin");

    if (!approvedByAllowedRole) {
      return {
        actionType: policy.actionType,
        authorityLevel: "L4",
        riskClass: policy.riskClass,
        decision: "requires_approval",
        reason: `Consequential action (L4) requires explicit human approval from '${policy.approverRoleCode ?? "authorised approver"}'. AI confidence never bypasses approval.`,
        auditRequired: true,
        overrideAllowed: true,
      };
    }

    if (!request.idempotencyKey) {
      return {
        actionType: policy.actionType,
        authorityLevel: "L4",
        riskClass: policy.riskClass,
        decision: "blocked",
        reason: "Idempotency key is required to prevent duplicate consequential execution.",
        auditRequired: true,
        overrideAllowed: true,
      };
    }

    return {
      actionType: policy.actionType,
      authorityLevel: "L4",
      riskClass: policy.riskClass,
      decision: "allowed",
      reason: `Human approval verified by '${request.humanApprovedBy}' (${request.humanApproverRole}).`,
      auditRequired: true,
      overrideAllowed: true,
    };
  }

  // L3: explicitly authorised low-risk action — require idempotency key
  if (!request.idempotencyKey) {
    return {
      actionType: policy.actionType,
      authorityLevel: "L3",
      riskClass: policy.riskClass,
      decision: "blocked",
      reason: "Idempotency key is required for automated L3 execution to prevent duplicate actions.",
      auditRequired: true,
      overrideAllowed: true,
    };
  }

  return {
    actionType: policy.actionType,
    authorityLevel: "L3",
    riskClass: policy.riskClass,
    decision: request.aiAvailable === false ? "fallback_used" : "allowed",
    reason:
      request.aiAvailable === false
        ? "AI unavailable; executed via deterministic L3 rule."
        : "Explicitly authorised low-risk L3 action permitted under policy.",
    auditRequired: true,
    overrideAllowed: true,
  };
}
