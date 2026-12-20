# NexusFM AI — Hands-Off Agent-First Implementation Plan

> **Architecture Style:** Modular Monolith (`Next.js 15 App Router` + `TypeScript` + `PostgreSQL 19` + `Genkit Gemini AI` with deterministic fallback)
> **Approved Baseline:** DEC-001 (Single-Enterprise MVP), DEC-002 (Generic Estate & Extensible Assets), DEC-003 (Controlled AI L0–L5)

---

## Architecture Overview

```text
src/
├── app/
│   ├── api/v1/                 # Versioned REST API (Zod-validated, auth + RBAC enforced)
│   └── <pages>/                # Role-aware App Router UI pages
├── lib/
│   ├── auth/                   # Session signing, password hashing (scrypt), RBAC + SoD helpers
│   ├── db/                     # PostgreSQL pool (pg), query/transaction helpers, migration runner
│   └── nexus/
│       ├── types.ts            # Unified conceptual domain contracts (DEC-002 generic)
│       ├── ai-policy.ts        # L0-L5 AI authority matrix, risk classifier, action evaluator
│       ├── extension-sdk.ts    # Configurable asset type schema validator (JSON Schema / Zod)
│       └── deterministic-ai.ts # Safe fallback rules when Gemini is unavailable
├── server/
│   └── modules/                # Logical modules (NOT microservices)
│       ├── estate/             # Enterprise -> Portfolio -> Site -> Building -> Floor -> Space
│       ├── assets/             # Generic asset registry, systems, components, lifecycle, QR
│       ├── inspections/        # Dynamic checklists, submissions, approvals, certificates
│       ├── maintenance/        # Service requests, PM plans, work orders, backlog, technicians
│       ├── sla/                # Operating calendars, shifts, holidays, SLA/OLA timers, escalations
│       ├── orchestration/      # Policy workflows, approvals, delegation, 30 cross-dept playbooks
│       ├── telemetry/          # Events, alert ingestion, deduplication, correlation rules
│       ├── ai-intelligence/    # 4 logical capabilities (Ops, Maintenance, Workflow, Knowledge)
│       ├── inventory/          # Spare parts, stock levels, reorder alerts, PR linkage
│       ├── ehs/                # Incidents, near-miss, Permit-to-Work (PTW), CAPA
│       ├── sustainability/     # Utility meters, consumption anomalies, carbon intensity
│       ├── integrations/       # Outbox pattern, signed webhooks, connector registry, retries
│       └── audit/              # Append-only hash-chained audit ledger
db/
├── migrations/                 # Ordered, idempotent SQL migrations for PostgreSQL 19
└── seed/                       # Single representative enterprise estate (DEC-002)
```

---

## Phased Delivery Roadmap (Hands-Off Execution Sequence)

### Phase 0 — Governance, Database & Auth Foundation
**Goal:** Replace fake `localStorage` state and persona-switching security holes with a real PostgreSQL foundation and enforceable server-side identity.
- Create governance docs (`AGENTS.md`, `GAP_ANALYSIS.md`, `IMPLEMENTATION_PLAN.md`, `REGISTERS.md`, `AGENT_CHECKLIST.md`).
- Design & commit PostgreSQL schema (`db/migrations/0001_initial_nexusfm.sql`) covering:
  - Enterprises, Organizations/Departments, Users, Roles, Permissions, Sessions, Delegations
  - Estate hierarchy (`portfolios`, `sites`, `buildings`, `floors`, `spaces` with materialized path)
  - Extensible Asset Model (`asset_type_definitions`, `asset_systems`, `assets`, `asset_components`, `asset_relationships`, `asset_lifecycle_events`)
  - Operational records (`service_catalogue`, `service_requests`, `checklist_templates`, `inspections`, `maintenance_plans`, `work_orders`, `work_order_parts`, `hydro_tests`, `certificates`)
  - SLA & Orchestration (`operating_calendars`, `sla_policies`, `workflow_definitions`, `workflow_instances`, `approval_requests`)
  - Events & Telemetry (`telemetry_sources`, `events`, `alerts`, `incidents`)
  - AI Governance (`ai_policies`, `ai_action_logs`, `ai_recommendations`, `knowledge_documents`)
  - Procurement/EHS/Utilities (`vendors`, `contracts`, `spare_parts`, `ehs_incidents`, `permits_to_work`, `utility_meters`, `meter_readings`)
  - Platform (`integration_connectors`, `outbox_events`, `idempotency_keys`, `audit_logs` with SHA-256 hash chain)
- Implement `src/lib/db/` client, `scripts/migrate.mjs`, and `scripts/seed.mjs` (representative multi-site enterprise with fire, HVAC, electrical, lift, coffee machine, water dispenser, and outdoor assets).
- Implement `src/lib/auth/` (scrypt password hashing, HMAC-signed `httpOnly` cookie sessions, RBAC + SoD middleware, optional `AUTH_DEMO_MODE=true` dev persona switcher that logs impersonation in `audit_logs`).
- Remove `ignoreBuildErrors` / `ignoreDuringBuilds` blockers in `next.config.ts`.
- **Gate:** `npm run typecheck`, `npm run build`, migrate + seed against live PostgreSQL 19 (requires `DATABASE_URL`).

### Phase 1 — Generic Estate, Asset Registry & Extension Framework
**Goal:** Deliver DEC-002 in full—any equipment category can be onboarded without modifying core code.
- Implement `/api/v1/estate/*` and `/api/v1/assets/*` backed by PostgreSQL + `audit_logs`.
- Implement dynamic `asset_type_definitions` API & UI (Admin can register new categories like `coffee_machine`, `water_dispenser`, `ev_charger`, `transformer`, `chiller`, `elevator` with JSON-schema attributes, default PM interval, criticality class, and linked checklist template).
- Migrate Asset Register UI (`/assets`) and QR Hub (`/qr`) from `useLocalStore` to API hooks with real pagination, filtering, asset hierarchy tree, and relationship viewer (parent/child, feeds/served-by, located-in).
- **Gate:** CRUD + validation tests; verify creating a brand-new asset category (`coffee_machine`) works end-to-end with zero core schema changes.

### Phase 2 — Core CMMS, Inspections, PM Scheduler & SLA Engine
**Goal:** Deliver MVP Core reliability.
- Dynamic `checklist_templates` + versioned submissions replacing hardcoded `src/lib/data.ts` arrays while preserving all 7 existing facility module tabs (`eandm`, `utilities`, `hvac`, `security`, `housekeeping`, `admin`, `fire`).
- Service Request intake portal + Service Catalogue + automated triage.
- Work Order full lifecycle (`requested → triaged → assigned → scheduled → in_progress → awaiting_parts → completed → verified → approved → closed`) with strict Separation of Duties (assignee cannot self-approve completion when policy requires independent review).
- Preventive Maintenance (PM) plan engine (calendar-based + meter/condition-triggered WO generation, idempotent cron endpoint).
- Operating calendars, shifts, holidays, SLA/OLA timer calculation, breach warnings, and automated escalation chains.
- Replace fake certificate/compliance data with DB-backed inspections, hydro tests, and printable PDF certificates with verifiable lookup ID.
- **Gate:** End-to-end test: Failed inspection → auto-raises Service Request/Alert → creates WO → SLA clock ticks → tech completes → manager approves → audit chain intact.

### Phase 3 — AI Operational Intelligence Fabric & L0–L5 Governance
**Goal:** Deliver MVP Intelligence safely (DEC-003).
- Build `src/lib/nexus/ai-policy.ts`: deterministic policy matrix mapping `(actionType, riskLevel, businessImpact, assetCriticality)` to L0–L5 authority, required permissions, evidence schema, approval role, and audit policy.
- Build `src/server/modules/ai-intelligence/` unifying the 4 logical capabilities (NO premature microservice agents):
  1. **Operational Intelligence:** Alert deduplication, storm suppression, temporal/spatial event correlation, priority scoring (deterministic rules + statistical scoring first!).
  2. **Maintenance Intelligence:** Failure hints, PM interval recommendations, root-cause checklist suggestions, spare-part predictions.
  3. **Workflow Intelligence:** Policy-controlled routine WO creation (L3), draft approval packages (L2/L4), approved task routing & escalation.
  4. **Enterprise Knowledge Intelligence:** Grounded Q&A over SOPs, compliance clauses, OEM manuals, and historical WOs stored in `knowledge_documents` (with prompt-injection delimiter isolation and source citation verification).
- Mandatory **AI safety controls:** Evidence-grounded citations, uncertainty display, duplicate-action prevention (`idempotency_key`), human override, token/cost budget cap, model version tracking, feedback thumbs-up/down tracking, and **automatic deterministic fallback** when `AI_ENABLED=false` or Gemini errors.
- Build AI Governance Console (`/ai-governance`) showing action logs, pending L2/L4 approvals, policy matrix editor, override controls, cost usage, and quality scores.
- **Gate:** Unit tests proving (a) AI confidence = 0.99 NEVER bypasses L4 approval, (b) L5 actions are unconditionally rejected, (c) platform works seamlessly with `AI_ENABLED=false`.

### Phase 4 — Command Centre & Cross-Department Orchestration (30 Scenarios)
**Goal:** Replace every hardcoded KPI with live PostgreSQL intelligence and codify cross-department coordination.
- Build **Enterprise Operational Command Centre** (`/`): live site/building health heatmap, computed compliance %, SLA breach risk queue, correlated incident groups, asset health scores, open approvals, AI executive briefing (grounded strictly in live DB aggregates with source links).
- Build declarative **Workflow / Playbook Engine** (`src/server/modules/orchestration/`) supporting `Trigger → Detection → Analysis → Risk → Recommendation → Approval → Coordination → Execution → Verification → Outcome`.
- Seed and test all **30 representative cross-department scenarios** (HVAC outage in server room, electrical fault needing spare parts, water leak in occupied space, coffee machine fault -> pantry + maintenance, repeated cleaning complaints -> vendor review, fire inspection failure, utility spike, repeat asset failure, critical stockout, lift failure -> accessibility alert, emergency contractor mobilization, asset replacement decision, etc.).
- Add Telemetry Ingestion API (`/api/v1/telemetry/events`) with API-key auth, schema validation, rate limiting, and alert correlation (ready for BMS/BACnet/Modbus/MQTT/IoT edge gateways without direct physical control).
- **Gate:** Replay synthetic event bursts → verify deduplication, correlation, playbook execution, escalation, and zero fabricated dashboard metrics.

### Phase 5 — Extended Enterprise Modules (EHS, Inventory, Vendors, Utilities, Workplace)
**Goal:** Close high-value CAFM/IWMS gaps pragmatically without rebuilding SAP/Oracle.
- **EHS & PTW:** Incident/near-miss reporting, hazard log, Permit-to-Work (hot work, electrical LOTO, confined space, height) linked to Work Orders, CAPA tracking.
- **Spare Parts & Inventory:** Stock levels, min/max reorder points, WO part consumption, lightweight Purchase Requisition workflow + ERP webhook handoff.
- **Vendors & Contracts:** Vendor directory, AMC/SLA contracts, performance scorecards computed from actual WO on-time closure & defect rates, warranty expiry alerts.
- **Utilities & Sustainability:** Meter registry (electric, water, gas, solar), interval readings, z-score / threshold anomaly detection, intensity KPIs (kWh/m²), carbon factor calculation.
- **Workplace Requests:** Employee self-service request intake, feedback, QR-code issue reporting (no heavy CAD/desk-booking bloat until validated).
- **Integrations Console:** Outbox queue viewer, signed webhook subscriptions, connector health, retry/dead-letter handling, API version docs.
- **Gate:** Cross-module integration tests (e.g., WO consumes last spare part → triggers reorder alert & draft PR → outbox event queued).

### Phase 6 — Mobile PWA, Real Offline Sync & Role-Specific UX
**Goal:** Replace fake offline toggle with genuine field usability.
- Role-tuned landing experiences (Technician mobile-first queue, Supervisor dispatch board, FM command view, EHS safety board, Security log, Executive briefing, Vendor portal view).
- Real **IndexedDB offline queue** + background sync retry with `idempotency_key` conflict detection (`server_updated_at` check) for inspections, photos, and WO updates.
- Harden QR scanning, photo compression/upload storage adapter, voice note transcription (graceful fallback when offline), i18n dictionary coverage, and WCAG AA accessibility basics.
- **Gate:** Simulate offline inspection submission → reconnect → verify idempotent sync into PostgreSQL with zero duplicates.

### Phase 7 — Security, Resilience, Standards Alignment & Release Readiness
**Goal:** Production-grade hardening aligned with ISO 41001, 55001, 27001, 50001, 14001, 45001, IEC 62443 (alignment, NOT claiming certification).
- Hash-chain integrity verifier endpoint for `audit_logs` (`/api/v1/audit/verify`).
- Rate limiting, security headers (`CSP`, `HSTS`, `X-Frame-Options`), parameterized SQL audit, secret scanning, dependency audit.
- Backup/restore verification script (`pg_dump` / `pg_restore` dry run) and `/api/health` readiness/liveness probes (DB + AI degradation status).
- Structured JSON logging, OpenTelemetry-compatible request tracing IDs, AI cost/latency metrics.
- Full E2E smoke test suite + clean production `npm run build` + operator runbook.

---

## Immediate Blockers Requiring User Input

1. **`DATABASE_URL` credentials** for the local PostgreSQL 19 instance (`postgresql-x64-19` on `localhost:5432` with `scram-sha-256` auth) — place it in `.env` (or provide password/dedicated role name) so migrations and seeding can execute.
2. **Confirm whether to keep Firebase completely out** of runtime (recommended: single PostgreSQL backend) and remove unused Firebase client wiring during Phase 1/2.
