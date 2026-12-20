# NexusFM AI — Controlled Governance & Traceability Registers

> **Classification tags:** `Verified` | `Assumed` | `Proposed` | `Requires Validation`
> **Approval statuses:** `Not Started` | `Draft` | `Under Review` | `Approved` | `Approved with Conditions` | `Rejected` | `Superseded`

---

## DEC — Decisions Register

| ID | Decision | Classification | Status | Notes |
|---|---|---|---|---|
| **DEC-001** | Single-enterprise MVP targeting one large multi-site organization; future multi-enterprise SaaS feasible via `enterprise_id` column | Verified | **Approved** | Preserved from Blueprint v5.0 |
| **DEC-002** | Configurable, industry-neutral estate & asset model (incl. outdoor/non-building assets) using one representative enterprise estate | Verified | **Approved** | Preserved from Blueprint v5.0; replaces extinguisher-only `Asset` |
| **DEC-003** | Controlled AI automation: L0–L5 policy authority; human approval for consequential actions; zero autonomous safety-critical/security/financial control | Verified | **Approved** | Preserved from Blueprint v5.0 |
| **DEC-004** | Use PostgreSQL 19 as single source of truth; deprecate `localStorage` store & unused Firestore runtime coupling | Proposed | Draft | Based on user installing PG 19 + senior eng. review |
| **DEC-005** | Build as a Modular Monolith (`src/server/modules/*`) before considering microservices or graph DBs | Proposed | Draft | Reduces operational complexity and cost |
| **DEC-006** | Override Blueprint Volume 0 code-freeze rule per direct user instruction to plan and build in-repo | Verified | Under Review | User asked to create checklists/files and proceed |

---

## BR — Core Business Requirements (MVP)

| ID | Requirement | Objective | Classification | Target Phase |
|---|---|---|---|---|
| **BR-001** | Unified estate & extensible asset registry supporting arbitrary equipment categories without core schema changes | DEC-002 | Verified | Phase 1 |
| **BR-002** | Reliable PM, CM, inspection, work-order, and SLA lifecycle continuing during AI outages | Pillar 1 | Verified | Phase 2 |
| **BR-003** | Enforceable authentication, RBAC, Separation of Duties, and tamper-evident audit logging | Security | Verified | Phase 0 |
| **BR-004** | Policy-governed AI assistance (L0–L5) with provenance, fallback, cost caps, and human override | DEC-003 | Verified | Phase 3 |
| **BR-005** | Cross-department coordination workflows across hard/soft FM, EHS, procurement, security, and management | Pillar 3 | Verified | Phase 4 |
| **BR-006** | Real-time computed command centre KPIs with zero fabricated/hardcoded compliance scores | Integrity | Verified | Phase 4 |

---

## AI — Logical Intelligence Capabilities & Authority

| ID | Capability | Preferred Method (Simpler First) | Max MVP Authority | Fallback When AI Offline |
|---|---|---|---|---|
| **AI-001** | Operational Intelligence (event dedup, storm suppression, correlation, priority scoring) | Deterministic rules + statistical scoring; GenAI only for executive summary | L1 (score/summarize), L3 (dedup/suppress) | Rule-based scoring & dedup |
| **AI-002** | Maintenance Intelligence (diagnosis hints, PM recommendation, failure pattern detection) | Statistical/trend rules + GenAI synthesis over WO history | L1 (recommend), L2 (draft PM/WO) | Template-based failure checklists |
| **AI-003** | Workflow Intelligence (routine WO creation, approved task routing, escalation) | Deterministic policy engine + rule routing | L3 (low-risk routine WO), L4 (consequential w/ approval) | Direct rule-based SLA routing |
| **AI-004** | Enterprise Knowledge Intelligence (SOP/compliance Q&A grounded in docs) | Postgres full-text/BM25 retrieval + GenAI grounded answer | L1 (read-only cited answer) | Keyword search over `knowledge_documents` |

---

## RISK — Key Risks Register

| ID | Risk | Severity | Mitigation | Status |
|---|---|---|---|---|
| **RISK-001** | Scope explosion ("build all 200 features at once") stalling delivery | Critical | Enforce MVP phases + Extension Framework; defer multi-tenant/digital twins/ERP replacement | Open |
| **RISK-002** | Client-side persona switching abused as auth bypass | Critical | Replace with server-side signed sessions; gate dev switcher behind `AUTH_DEMO_MODE` + audit | Open |
| **RISK-003** | Fabricated compliance KPIs causing audit/legal exposure | Critical | Compute all KPIs from PostgreSQL; display explicit `N/A` / `No data` states | Open |
| **RISK-004** | LLM hallucination or prompt injection triggering bad actions | High | L0–L5 policy matrix, human approval gates, delimiter isolation, idempotency, evidence check | Open |
| **RISK-005** | PostgreSQL 19 driver/tooling incompatibility or missing credentials | High | Use standard `pg` + pure SQL migrations; await `DATABASE_URL` from user | Open |
| **RISK-006** | Suppressed TS/ESLint build errors hiding runtime bugs | High | Remove `ignoreBuildErrors` / `ignoreDuringBuilds` in Phase 0 | Open |
| **RISK-007** | AI API cost spikes or Gemini downtime halting operations | Medium | Daily token budget cap + automatic deterministic fallback | Open |

---

## ASM — Assumptions Register

| ID | Assumption | Classification | Validation Needed |
|---|---|---|---|
| **ASM-001** | Single local PostgreSQL 19 instance is available for dev/MVP testing on `localhost:5432` | Verified (service running) | User must supply `DATABASE_URL` credentials |
| **ASM-002** | `GEMINI_API_KEY` in `.env` is valid for Genkit `gemini-2.5-flash` calls | Requires Validation | Live test during Phase 3 |
| **ASM-003** | Representative enterprise estate (multi-site campus, plant, office, outdoor utility) is acceptable for MVP validation | Assumed | Product owner confirmation |
| **ASM-004** | Existing 7 facility checklist modules reflect desired domain starting templates | Assumed | Confirm which checklists become statutory vs optional |

---

## OQ — Open Questions

| ID | Question | Impact | Owner |
|---|---|---|---|
| **OQ-001** | What are the PostgreSQL 19 `DATABASE_URL` credentials (or dedicated DB user) for this machine? | Blocks live migration & seed execution | User / Infra |
| **OQ-002** | Should unused Firebase client code and `firestore.rules` be removed once PostgreSQL replaces `useLocalStore`? | Reduces attack surface & confusion | User / Product Owner |
| **OQ-003** | Which external systems exist in the target enterprise (SAP/Oracle ERP, BMS/BACnet, Active Directory/SSO, WhatsApp/Teams)? | Prioritizes Phase 5 integration connectors | Product Owner |
| **OQ-004** | Which currency/locale should be primary for cost & SLA reporting (currently mixed INR/global)? | Reporting consistency | Product Owner |
