# NexusFM AI — Current State Audit & Gap Analysis

> **Status:** Draft (Verified against repository on 2026-12-20)
> **Scope:** Compares existing `ExInspectPro` codebase against the NexusFM AI Master Product Blueprint v5.0.

---

## 1. Executive Verdict (No Sugar-Coating)

`ExInspectPro` is a **well-styled UI prototype for Fire Extinguisher compliance + 7 static checklist modules**, NOT yet a production CAFM/IWMS/CMMS platform.

**Verified Strengths:**
- Clean Next.js `15.3.8` App Router + React `18.3.1` + TypeScript `5` setup (`npm run typecheck` passes cleanly).
- Consistent dark-mode component library (`src/components/ui/*` built on Radix UI + Tailwind CSS).
- Rich domain-starting checklists across 7 operational tabs (`eandm`, `utilities`, `hvac`, `security`, `housekeeping`, `admin`, `fire`).
- Working Genkit integration wiring (`src/ai/genkit.ts`, `compliance-analysis-tool.ts`, `audio-feedback-flow.ts`).
- Multi-jurisdiction compliance concept (`src/lib/jurisdictions.ts`, AHJ profiles, BIS/NFPA/BS/DCD/AS standards).

**Critical Limitations & Risks (Must Fix Before Scaling):**
1. **Zero real database persistence (`CRITICAL`):** All CRUD operations mutate an in-memory singleton (`src/lib/store.ts`) mirrored to browser `localStorage`. On reload, `sites` and `jurisdictions` are overwritten by hardcoded constants. Two browser tabs or two users cannot share data.
2. **Zero real authentication / broken RBAC (`CRITICAL`):** `RoleContext` (`src/context/role-context.tsx`) reads/writes a plain string in `localStorage` and lets anyone click **"Switch to this Persona"** in Settings to become System Admin. `src/components/auth/login-page.tsx` uses anonymous Firebase sign-in and isn't mounted in the app layout.
3. **Hardcoded fire-extinguisher asset model (`HIGH` — violates DEC-002):** `Asset` in `src/lib/types.ts` embeds `ExtinguisherType`, `ExtinguisherCapacity`, `pressureRating`, `testPressure`, `lastHydroTestAt`. You cannot onboard a chiller, transformer, lift, coffee machine, EV charger, or outdoor perimeter asset without hacking unrelated fields.
4. **No API layer or backend validation (`CRITICAL`):** Zero `src/app/api/**` routes exist. Only `src/app/actions.ts` exists (2 Genkit flows + 1 simulated `setTimeout(500)` regulatory feed).
5. **Fabricated/hardcoded KPIs & compliance claims (`HIGH`):** `dashboard-page.tsx` displays hardcoded strings like `+4.2% MoM`, `9.4/10`, `98.5% Vendor SLA`, `100% Pass Rate`, `0 Critical Defects`, `0 Missing Records`, and static `MONTHLY_TREND`. `audit/page.tsx` displays hardcoded `100% OK Zero record tampering` and `7 Years Retention`. In an enterprise audit product, fake compliance metrics are a liability.
6. **Build safety disabled (`HIGH`):** `next.config.ts` sets `typescript: { ignoreBuildErrors: true }` and `eslint: { ignoreDuringBuilds: true }`.
7. **Dual/unused Firebase footprint (`MEDIUM`):** `firestore.rules` is permissive (`allow create, update, delete: if isSignedIn(); // TODO: Add role check`), and Firebase is not used by any operational view. Keep PostgreSQL as the single source of truth and retire Firestore coupling.
8. **No AI Authority / Safety Governance (`HIGH` — violates DEC-003):** No L0–L5 policy matrix, no approval gates, no idempotency, no prompt-injection guardrails, no AI audit ledger, no token/cost caps, no deterministic fallback when Gemini fails.
9. **Simulated offline mode (`MEDIUM`):** `toggleOfflineMode()` only flips a boolean and fakes `offlineQueueCount = 2`. No IndexedDB outbox, no Service Worker, no conflict resolution.
10. **Missing core enterprise CMMS/IWMS pillars (`HIGH`):** No SLA/OLA timer engine, no preventive maintenance (PM) schedule generator, no operating calendars/shifts, no service request intake/catalogue, no cross-department orchestration engine, no spare parts/inventory, no vendor contract/SLA tracking, no permit-to-work/EHS incidents, no real-time telemetry/event ingestion, no space/occupancy management, no integration outbox/webhooks.

---

## 2. Strategic Pushback & Engineering Decisions

Before blindly implementing "200 features + 14 volumes":
1. **Don't build everything at once.** Trying to build robotics, digital twins, full ERP/GL, multi-customer billing, and 30 autonomous agents in V1 produces fragile stubs. Execute **DEC-001/002/003 strictly**: a rock-solid **Single-Enterprise Modular Monolith MVP** first, with an **Extension Framework** so future packs plug in cleanly.
2. **Don't replace SAP/Oracle/BMS.** Build clean integration contracts + transactional outbox for ERP/HR/Finance/Access Control/Fire Panels. Keep life-safety & physical control read-only (L5 excluded).
3. **Skip Graph DB & Microservices for MVP.** PostgreSQL 19 (relational + materialized path hierarchy + JSONB custom attributes + GIN indexes + append-only event/audit logs) beats premature Neo4j + microservice sprawl on cost, latency, transactional integrity, and team velocity.
4. **Resolve Blueprint vs. User Prompt Contradiction:** The pasted Master Prompt forbids producing schemas/code before approving Volume 0. Your explicit instruction overrides that for this workspace—we will preserve DEC-001, DEC-002, DEC-003 and L0–L5 governance strictly, while delivering the governance kit, Postgres schema, and code foundations immediately.
5. **PostgreSQL 19 Note:** You have PostgreSQL **19** running on `localhost:5432` with `scram-sha-256` auth. We need `DATABASE_URL` credentials in `.env` to execute live migrations. Using standard `pg` + pure parameterized SQL migrations (or Drizzle ORM once installed) ensures rock-solid compatibility without bleeding-edge Rust engine issues.

---

## 3. Domain-by-Domain Classification & Gap Matrix

Legend:
- **Boundary:** `Core Platform` | `Native Module` | `Integration` | `Future Innovation` | `Out of Scope`
- **Action:** `Build` | `Integrate` | `Partner` | `Defer` | `Exclude`
- **Current State:** `Missing` | `Mock/UI Only` | `Partial` | `Real`

| Domain | Blueprint Scope | Current State | Boundary | Action | Target Phase |
|---|---|---|---|---|---|
| **Foundation** | PostgreSQL, Auth, RBAC, SoD, Audit Ledger, API v1 | Missing (`localStorage` mock) | Core Platform | Build | Phase 0–1 |
| **Estate & Asset Model** | Portfolio → Site → Building → Floor → Space → System → Asset → Component + outdoor/non-building | Partial (flat sites + extinguisher-only `Asset`) | Core Platform | Build | Phase 1 |
| **Extension Framework** | Configurable asset types, JSONB schema validation, dynamic checklists, module manifests | Missing (hardcoded TS arrays) | Core Platform | Build | Phase 1–2 |
| **A. Engineering & Maintenance** | PM, CM, WO lifecycle, scheduling, tech allocation, backlog, criticality, health score, calibration, warranties, compliance evidence | Mock/UI Only (basic 6-stage WO for extinguishers) | Core Platform | Build | Phase 2 |
| **A. Advanced Reliability** | Predictive/CBM, RCA, FMEA, RCM, RBI, replacement planning | Missing | Native Module / Future | Defer (health score in MVP, full RCM/FMEA later) | Phase 4 / 6 |
| **B. Building Eng. Systems** | HVAC, Electrical, Transformers, UPS, DG, Solar, BESS, Plumbing, Pumps, Fire, Lifts, Lighting, BMS, Air, Refrig, EV, Specialist | Mock/UI Only (static checklists for some) | Native Module (config packs) | Build (via Asset Type Extensions) | Phase 2–3 |
| **C. Soft FM** | Housekeeping, cleaning QA, gardening, pest, waste, catering/pantry, coffee, water dispensers, vending, reception, mailroom, transport, parking, consumables | Mock/UI Only (static checklists) | Native Module | Build (service requests + QA checklists) | Phase 3 / 5 |
| **D. Workplace & Admin** | Space, occupancy, desk/room booking, employee requests, IEQ, concierge, accessibility, feedback, analytics | Missing (only basic admin logs checklist) | Native Module / Partner | Build requests; Defer booking | Phase 5 |
| **E. Physical Security & Life Safety** | Fire inspections/hydro tests (strong start), access control, CCTV/VMS, intrusion, visitors, contractor access, patrols, keys, emergency | Partial (fire UI + security checklists) | Native Module + Integration | Build logs/compliance; **Integrate** ACS/CCTV/Fire panels (NO autonomous control) | Phase 3 / 5 |
| **F. EHS** | Incidents, near-miss, hazards, risk assessments, Permit-to-Work (PTW), contractor safety, CAPA, regulatory evidence | Missing | Native Module | Build PTW + incidents + CAPA | Phase 5 |
| **G. Procurement & Supply Chain** | Native spare parts/inventory/reorder alerts; PR/PO/Goods Receipt/Invoice matching | Missing | Native (parts) + Integration (ERP) | Build lightweight inventory/PR; **Integrate** ERP for PO/AP | Phase 5 |
| **H. Finance & Commercial** | Budgets, OPEX/CAPEX, cost centres, TCO, billing, invoice reconciliation | Missing (just a `serviceCost` number) | Integration + Light Native | Track WO cost natively; **Integrate** ERP/GL | Phase 5 |
| **I. Sustainability & Utilities** | Meters, energy/water/gas, solar, carbon, anomaly detection, waste analytics | Mock/UI Only (meter checklist) | Native Module + Integration | Build meter readings + anomaly rules | Phase 4–5 |
| **J. Commercial FM Provider Ops** | Multi-customer, customer portals, billing, profitability, segregated tenants | Missing | Out of Scope (DEC-001) | Exclude from MVP (keep `enterprise_id` hook) | Post-MVP |
| **K. Operational Command Centre** | Real-time visibility, risk dashboards, alert correlation/dedup, SLA breach prediction, AI exec briefings | Mock/UI Only (hardcoded KPIs) | Core Platform | Build (computed from real DB!) | Phase 4 |
| **AI Intelligence Fabric** | Event ingestion, dedup, correlation, L0–L5 policy matrix, maintenance assist, knowledge assist, fallback | Partial (2 unguarded Genkit prompts) | Core Platform | Build | Phase 3 |
| **Cross-Dept Orchestration** | 30 scenarios, SLA/OLA, escalations, approval workflows, delegation of authority | Missing | Core Platform | Build engine + 10 core workflows -> 30 scenarios | Phase 4 |
| **Smart Buildings / IT-OT** | BACnet, Modbus, OPC UA, MQTT, IoT, BIM, Digital Twins, Robotics | Missing | Integration / Future | Build ingestion API/outbox now; **Defer** direct OT gateways & twins | Phase 4 / Post-MVP |
| **Mobile & Offline UX** | Role-specific views, QR/RFID, offline IndexedDB queue, camera, voice, i18n, a11y | Partial (QR/camera/voice UI; fake offline bool) | Core Platform | Build real IndexedDB sync + responsive PWA | Phase 6 |
| **Security, NFRs & Standards** | Zero Trust, audit hash chain, encryption, backups, observability, ISO 41001/55001/27001/50001/14001/45001/IEC 62443 alignment | Missing | Core Platform | Build continuously from Phase 0 | All Phases |
