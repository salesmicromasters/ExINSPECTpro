# NexusFM AI — Agent-First Execution Checklist

Update checkboxes live as work progresses: `[ ]` Pending · `[/]` In Progress · `[x]` Done · `[!]` Blocked.

---

## Phase 0 — Governance, Database & Auth Foundation
- [x] Audit existing `ExInspectPro` codebase (`src/`, `package.json`, `next.config.ts`, `firestore.rules`, AI flows)
- [x] Create `AGENTS.md` operating rules for agent-first development
- [x] Create `.env.example` template
- [x] Create `docs/nexusfm/GAP_ANALYSIS.md`
- [x] Create `docs/nexusfm/IMPLEMENTATION_PLAN.md`
- [x] Create `docs/nexusfm/REGISTERS.md`
- [x] Create `docs/nexusfm/AGENT_CHECKLIST.md`
- [x] Author canonical PostgreSQL migration `db/migrations/0001_initial_nexusfm.sql` (DEC-001/002/003 compliant)
- [x] Author representative enterprise seed SQL/script `db/seed/0001_demo_enterprise.sql`
- [x] Author core platform types `src/lib/nexus/types.ts`
- [x] Author L0–L5 AI Authority & Safety Policy Engine `src/lib/nexus/ai-policy.ts`
- [x] Author deterministic AI fallback analyzer `src/lib/nexus/deterministic-ai.ts`
- [x] Author configurable Asset Type Extension SDK `src/lib/nexus/extension-sdk.ts`
- [x] Author password hashing & session primitives `src/lib/auth/crypto.ts`
- [x] Author migration & seed runner scripts (`scripts/migrate.mjs`, `scripts/seed.mjs`) — ready for `pg` + `DATABASE_URL`
- [x] Run live migration + seed against PostgreSQL 19 (`nexusfm_ai`)
- [x] Install `pg` + `@types/pg`, add `src/lib/db/pool.ts`, and wire `/api/health` readiness endpoint
- [x] Mount real Auth session middleware + RBAC/SoD guard helpers across `/api/v1/*` (`src/lib/auth/session.ts`, `src/lib/auth/rbac.ts`, `src/app/api/v1/auth/*`, `scripts/seed-users.mjs`, `src/server/modules/audit/audit-service.ts`)
- [x] Remove `ignoreBuildErrors` and `ignoreDuringBuilds` from `next.config.ts` and resolve all lint/TS errors (strict `next build` passed cleanly!)

## Phase 1 — Generic Estate, Asset Registry & Extension Framework
- [ ] Implement `src/server/modules/estate/` + `/api/v1/estate/*` (enterprise → portfolio → site → building → floor → space + outdoor)
- [ ] Implement `src/server/modules/assets/` + `/api/v1/assets/*` + `/api/v1/asset-types/*`
- [ ] Build Asset Type Extension Admin UI (add `coffee_machine`, `water_dispenser`, `ev_charger`, etc. without core code changes)
- [ ] Migrate `/assets` UI from `useLocalStore` to PostgreSQL API hooks
- [ ] Migrate `/qr` Hub to real asset QR codes + verification URL

## Phase 2 — Core CMMS, Inspections, PM Scheduler & SLA Engine
- [ ] Implement dynamic `checklist_templates` & versioned submissions (port all 7 existing facility tabs)
- [ ] Implement Service Catalogue & Service Request intake API/UI
- [ ] Implement full Work Order lifecycle API/UI with Separation of Duties enforcement
- [ ] Implement Preventive Maintenance (PM) schedule generator (idempotent job)
- [ ] Implement Operating Calendars, Shifts, Holidays, SLA/OLA timer engine & escalation policy processor
- [ ] Migrate `/inspections`, `/maintenance`, `/hydro-test`, `/certificates`, `/audit` to PostgreSQL

## Phase 3 — AI Operational Intelligence Fabric (L0–L5)
- [ ] Wire `ai-policy.ts` into Genkit flows + `ai_action_logs` + `ai_recommendations` DB tables
- [ ] Implement Operational Intelligence (dedup, storm suppression, correlation, priority scoring)
- [ ] Implement Maintenance Intelligence (grounded failure analysis & PM recommendations)
- [ ] Implement Workflow Intelligence (L3 routine WO creation, L2/L4 approval drafts)
- [ ] Implement Enterprise Knowledge Intelligence (SOP search + cited Q&A + prompt-injection guards)
- [ ] Build `/ai-governance` Console (policy matrix, approvals, overrides, cost tracking, feedback)
- [ ] Verify automated tests: L4 never auto-executes, L5 unconditionally blocked, works with `AI_ENABLED=false`

## Phase 4 — Command Centre & 30 Cross-Department Scenarios
- [ ] Replace all hardcoded KPIs on `/` with real PostgreSQL aggregates & risk heatmaps
- [ ] Implement declarative Playbook / Orchestration engine (`src/server/modules/orchestration/`)
- [ ] Seed & verify 30 cross-department scenarios (Trigger → Outcome)
- [ ] Build `/api/v1/telemetry/events` ingestion endpoint (API key, schema validation, correlation)
- [ ] Add AI Executive Briefing grounded strictly in live DB aggregates with citation links

## Phase 5 — Extended Enterprise Modules
- [ ] EHS: incidents, near-miss, hazards, Permit-to-Work (PTW), CAPA
- [ ] Spare Parts & Inventory: stock, reorder alerts, WO consumption, draft PR
- [ ] Vendors & Contracts: vendor directory, AMC/SLA scorecards, warranty alerts
- [ ] Utilities & Sustainability: meter registry, readings, anomaly detection, carbon intensity
- [ ] Workplace Requests: employee QR issue reporting & feedback
- [ ] Integrations Console: transactional outbox, signed webhooks, retries, dead-letter queue

## Phase 6 — Mobile PWA, Real Offline Sync & Role UX
- [ ] Implement IndexedDB offline queue + idempotent background sync + conflict detection
- [ ] Build role-tuned mobile views (Technician, Supervisor, FM, EHS, Security, Housekeeping, Executive, Vendor)
- [ ] Compress & persist uploaded inspection photos safely
- [ ] Complete i18n dictionary coverage & WCAG AA accessibility pass

## Phase 7 — Security, Resilience & Release Readiness
- [ ] Implement SHA-256 hash-chain audit integrity verifier (`/api/v1/audit/verify`)
- [ ] Add security headers (`CSP`, `HSTS`, `X-Frame-Options`), rate limiting, secret scan
- [ ] Add `pg_dump` / `pg_restore` backup verification script & runbook
- [ ] Add structured JSON logging + request correlation IDs
- [ ] Pass full `npm run typecheck`, `npm run lint`, `npm run build`, and E2E smoke test suite
