# AGENTS.md — NexusFM AI Operating Rules

This repository is evolving from **Ex-INSPECT Pro** (fire extinguisher UI prototype) into **NexusFM AI** (AI-first Intelligent Operations Platform — CAFM / IWMS / CMMS / EAM) built as a **Modular Monolith on Next.js 15 + PostgreSQL + Genkit AI**.

Before editing code, read:
- `docs/nexusfm/GAP_ANALYSIS.md`
- `docs/nexusfm/IMPLEMENTATION_PLAN.md`
- `docs/nexusfm/AGENT_CHECKLIST.md`
- `docs/nexusfm/REGISTERS.md`

## Non-Negotiable Product Decisions

- **DEC-001 (Single-Enterprise MVP):** Build for ONE large enterprise operating multiple sites and buildings. Keep `enterprise_id` / `tenant_id` columns on core tables for future SaaS isolation, but DO NOT build multi-customer billing, customer portals, or marketplace UI yet.
- **DEC-002 (Generic Enterprise Estate & Extensible Assets):** Never hardcode fire-extinguisher-only fields onto core `assets`. Core hierarchy is `enterprise -> portfolio -> site -> building -> floor -> space -> asset_system -> asset -> component` (plus outdoor/distributed non-building assets). Category-specific attributes live in validated `asset_type_schemas` + `assets.attributes` (`JSONB`).
- **DEC-003 (Controlled AI Automation):** AI authority is strictly policy-governed via levels **L0–L5**:
  - **L0:** Observe
  - **L1:** Analyse & Recommend
  - **L2:** Prepare Action Draft for Review
  - **L3:** Execute Explicitly Authorised Low-Risk Action (only with policy match, idempotency key, evidence, and audit log)
  - **L4:** Execute Consequential Action ONLY After Human Approval
  - **L5:** Safety-Critical Physical / Security / Financial Control — **FORBIDDEN** from autonomous AI execution.
  - **AI confidence NEVER independently authorises an action.**
  - Core operations (asset lookup, inspections, work orders, SLAs, event ingestion, audit logs) **MUST keep working when Gemini/AI services are offline**.

## Engineering Standards

1. **PostgreSQL is the Single Source of Truth:** Do not add new entities to `src/lib/store.ts` (`localStorage`). Migrate existing entities progressively to PostgreSQL via server services and `/api/v1/*` route handlers. Do not introduce a second DB (deprecate Firestore usage rather than dual-writing).
2. **Modular Monolith First:** Organize domain logic under `src/server/modules/<domain>/` with clear boundaries (`estate`, `assets`, `maintenance`, `inspections`, `orchestration`, `ai-governance`, `integrations`, `auth`, `audit`). Do not split into microservices or add Neo4j/graph databases without proven need.
3. **Real Server-Side Auth & RBAC:** Every API route and server action must verify the authenticated session and check RBAC + Separation of Duties (e.g., creator cannot self-approve high-risk work orders or statutory inspections). Never trust client-supplied `userName` or `userRole`.
4. **No Fake Metrics or Mock Fallbacks in Production Paths:** Every KPI, chart, SLA score, and audit badge must derive from real database records (or show an explicit empty/unconfigured state).
5. **Preserve Build Integrity:** Do not re-enable `ignoreBuildErrors: true` or `ignoreDuringBuilds: true` once cleaned up. Every checklist step must pass `npm run typecheck` and relevant automated tests before being marked `[x]`.
6. **Auditability & Idempotency:** All state mutations write an append-only row to `audit_logs` (with actor, role, entity, before/after diff hash). Mutating endpoints triggered by automation, AI, or offline sync must require an `idempotency_key`.
7. **Security Hygiene:** Never bypass `pg_hba.conf`, commit secrets, disable CSRF/auth checks, or execute untrusted LLM output directly against SQL/shells/actuators.
8. **Evidence Discipline:** Distinguish `Verified`, `Assumed`, `Proposed`, and `Requires Validation` in documentation and code comments. Never claim compliance certification (only *alignment* with ISO 41001/55001/27001/etc.).
