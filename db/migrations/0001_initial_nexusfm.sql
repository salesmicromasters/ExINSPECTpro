-- NexusFM AI — Canonical Initial Schema (PostgreSQL 19 compatible)
-- Preserves:
--   DEC-001: Single-enterprise MVP (tenant-ready via enterprise_id)
--   DEC-002: Industry-neutral estate & extensible asset model (JSONB schema extensions)
--   DEC-003: Controlled AI automation (L0-L5 policies, approval gates, auditability, idempotency)

BEGIN;

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ============================================================================
-- 1. ENTERPRISE, ORGANISATION, IDENTITY & ACCESS CONTROL
-- ============================================================================

CREATE TABLE IF NOT EXISTS enterprises (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code            TEXT NOT NULL UNIQUE,
    name            TEXT NOT NULL,
    default_currency TEXT NOT NULL DEFAULT 'USD',
    default_timezone TEXT NOT NULL DEFAULT 'UTC',
    settings        JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS departments (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    parent_id       UUID REFERENCES departments(id) ON DELETE SET NULL,
    code            TEXT NOT NULL,
    name            TEXT NOT NULL,
    department_type TEXT NOT NULL CHECK (department_type IN (
        'facilities', 'engineering', 'hvac', 'electrical', 'fire_life_safety',
        'security', 'ehs', 'housekeeping', 'workplace_admin', 'procurement',
        'finance', 'sustainability', 'it_ot', 'executive'
    )),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (enterprise_id, code)
);

CREATE TABLE IF NOT EXISTS roles (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    code            TEXT NOT NULL,
    name            TEXT NOT NULL,
    access_level    TEXT NOT NULL,
    permissions     TEXT[] NOT NULL DEFAULT '{}',
    description     TEXT,
    UNIQUE (enterprise_id, code)
);

CREATE TABLE IF NOT EXISTS users (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    department_id   UUID REFERENCES departments(id) ON DELETE SET NULL,
    email           TEXT NOT NULL UNIQUE,
    full_name       TEXT NOT NULL,
    password_hash   TEXT, -- scrypt salt:hash; NULL allowed for SSO-only accounts
    job_title       TEXT,
    preferred_locale TEXT NOT NULL DEFAULT 'en',
    is_active       BOOLEAN NOT NULL DEFAULT true,
    is_service_account BOOLEAN NOT NULL DEFAULT false,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS user_roles (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role_id         UUID NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    scope_site_id   UUID, -- NULL means enterprise-wide
    assigned_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (user_id, role_id, scope_site_id)
);

CREATE TABLE IF NOT EXISTS authority_delegations (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    delegator_id    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    delegate_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    scope_permissions TEXT[] NOT NULL,
    valid_from      TIMESTAMPTZ NOT NULL,
    valid_until     TIMESTAMPTZ NOT NULL,
    reason          TEXT NOT NULL,
    is_active       BOOLEAN NOT NULL DEFAULT true,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    CHECK (valid_until > valid_from)
);

CREATE TABLE IF NOT EXISTS auth_sessions (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash      TEXT NOT NULL UNIQUE,
    active_role_code TEXT NOT NULL,
    impersonated_by UUID REFERENCES users(id) ON DELETE SET NULL,
    ip_address      TEXT,
    user_agent      TEXT,
    expires_at      TIMESTAMPTZ NOT NULL,
    revoked_at      TIMESTAMPTZ,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================================
-- 2. GENERIC ENTERPRISE ESTATE HIERARCHY (DEC-002)
-- Supports portfolios -> sites -> buildings -> floors -> spaces
-- PLUS outdoor, distributed, and non-building assets attached at site/zone level.
-- ============================================================================

CREATE TABLE IF NOT EXISTS portfolios (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    code            TEXT NOT NULL,
    name            TEXT NOT NULL,
    region          TEXT,
    metadata        JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (enterprise_id, code)
);

CREATE TABLE IF NOT EXISTS sites (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    portfolio_id    UUID REFERENCES portfolios(id) ON DELETE SET NULL,
    code            TEXT NOT NULL,
    name            TEXT NOT NULL,
    site_type       TEXT NOT NULL DEFAULT 'campus' CHECK (site_type IN (
        'campus', 'office', 'plant', 'warehouse', 'data_center', 'retail',
        'healthcare', 'outdoor_utility', 'distributed', 'other'
    )),
    country_code    TEXT NOT NULL,
    state_province  TEXT,
    city            TEXT,
    address         TEXT,
    jurisdiction_id TEXT,
    timezone        TEXT NOT NULL DEFAULT 'UTC',
    gross_area_sqm  NUMERIC(14,2),
    latitude        DOUBLE PRECISION,
    longitude       DOUBLE PRECISION,
    is_active       BOOLEAN NOT NULL DEFAULT true,
    metadata        JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (enterprise_id, code)
);

CREATE TABLE IF NOT EXISTS buildings (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    site_id         UUID NOT NULL REFERENCES sites(id) ON DELETE CASCADE,
    code            TEXT NOT NULL,
    name            TEXT NOT NULL,
    is_outdoor_zone BOOLEAN NOT NULL DEFAULT false, -- true for yards, parking, perimeter rings
    gross_area_sqm  NUMERIC(14,2),
    floor_count     INT,
    year_built      INT,
    metadata        JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (site_id, code)
);

CREATE TABLE IF NOT EXISTS floors (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    building_id     UUID NOT NULL REFERENCES buildings(id) ON DELETE CASCADE,
    code            TEXT NOT NULL,
    name            TEXT NOT NULL,
    level_index     INT NOT NULL DEFAULT 0,
    area_sqm        NUMERIC(14,2),
    UNIQUE (building_id, code)
);

CREATE TABLE IF NOT EXISTS spaces (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    site_id         UUID NOT NULL REFERENCES sites(id) ON DELETE CASCADE,
    building_id     UUID REFERENCES buildings(id) ON DELETE SET NULL,
    floor_id        UUID REFERENCES floors(id) ON DELETE SET NULL,
    code            TEXT NOT NULL,
    name            TEXT NOT NULL,
    space_type      TEXT NOT NULL CHECK (space_type IN (
        'office', 'server_room', 'plant_room', 'substation', 'warehouse',
        'lab', 'pantry', 'washroom', 'lobby', 'corridor', 'meeting_room',
        'parking', 'roof', 'outdoor_yard', 'perimeter', 'stairwell', 'other'
    )),
    capacity_persons INT,
    area_sqm        NUMERIC(12,2),
    is_critical_zone BOOLEAN NOT NULL DEFAULT false,
    accessibility_notes TEXT,
    metadata        JSONB NOT NULL DEFAULT '{}'::jsonb,
    UNIQUE (site_id, code)
);

-- ============================================================================
-- 3. EXTENSIBLE ASSET REGISTRY & EXTENSION FRAMEWORK (DEC-002)
-- New equipment types (coffee_machine, water_dispenser, ev_charger, chiller...)
-- are registered as rows in asset_type_definitions with JSON attribute schemas.
-- ============================================================================

CREATE TABLE IF NOT EXISTS asset_type_definitions (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    code            TEXT NOT NULL, -- e.g. 'fire_extinguisher', 'chiller', 'coffee_machine'
    name            TEXT NOT NULL,
    domain          TEXT NOT NULL CHECK (domain IN (
        'fire_life_safety', 'hvac', 'electrical', 'mechanical', 'plumbing',
        'vertical_transport', 'bms_iot', 'energy_storage', 'ev_charging',
        'soft_fm_equipment', 'security', 'outdoor_infrastructure', 'specialist'
    )),
    version         INT NOT NULL DEFAULT 1,
    is_core         BOOLEAN NOT NULL DEFAULT false,
    attribute_schema JSONB NOT NULL DEFAULT '{"fields":[]}'::jsonb,
    default_pm_interval_days INT,
    default_criticality TEXT NOT NULL DEFAULT 'medium' CHECK (default_criticality IN ('critical','high','medium','low')),
    safety_critical BOOLEAN NOT NULL DEFAULT false,
    extension_manifest JSONB NOT NULL DEFAULT '{}'::jsonb,
    is_active       BOOLEAN NOT NULL DEFAULT true,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (enterprise_id, code, version)
);

CREATE TABLE IF NOT EXISTS asset_systems (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    site_id         UUID NOT NULL REFERENCES sites(id) ON DELETE CASCADE,
    code            TEXT NOT NULL,
    name            TEXT NOT NULL,
    domain          TEXT NOT NULL,
    owner_department_id UUID REFERENCES departments(id) ON DELETE SET NULL,
    criticality     TEXT NOT NULL DEFAULT 'medium' CHECK (criticality IN ('critical','high','medium','low')),
    description     TEXT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (site_id, code)
);

CREATE TABLE IF NOT EXISTS vendors (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    code            TEXT NOT NULL,
    name            TEXT NOT NULL,
    vendor_type     TEXT NOT NULL DEFAULT 'service_contractor',
    contact_name    TEXT,
    contact_email   TEXT,
    contact_phone   TEXT,
    qualification_status TEXT NOT NULL DEFAULT 'approved' CHECK (qualification_status IN ('pending','approved','conditional','suspended')),
    performance_score NUMERIC(5,2),
    metadata        JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (enterprise_id, code)
);

CREATE TABLE IF NOT EXISTS contracts (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    vendor_id       UUID NOT NULL REFERENCES vendors(id) ON DELETE RESTRICT,
    contract_number TEXT NOT NULL,
    title           TEXT NOT NULL,
    contract_type   TEXT NOT NULL CHECK (contract_type IN ('amc','oem_warranty','soft_fm','security','calibration','on_call','other')),
    start_date      DATE NOT NULL,
    end_date        DATE NOT NULL,
    annual_value    NUMERIC(14,2),
    currency        TEXT NOT NULL DEFAULT 'USD',
    status          TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('draft','active','expiring','expired','terminated')),
    sla_terms       JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (enterprise_id, contract_number)
);

CREATE TABLE IF NOT EXISTS assets (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    asset_type_id   UUID NOT NULL REFERENCES asset_type_definitions(id) ON DELETE RESTRICT,
    system_id       UUID REFERENCES asset_systems(id) ON DELETE SET NULL,
    parent_asset_id UUID REFERENCES assets(id) ON DELETE SET NULL,
    site_id         UUID NOT NULL REFERENCES sites(id) ON DELETE RESTRICT,
    building_id     UUID REFERENCES buildings(id) ON DELETE SET NULL,
    floor_id        UUID REFERENCES floors(id) ON DELETE SET NULL,
    space_id        UUID REFERENCES spaces(id) ON DELETE SET NULL,
    owner_department_id UUID REFERENCES departments(id) ON DELETE SET NULL,
    amc_contract_id UUID REFERENCES contracts(id) ON DELETE SET NULL,
    unique_asset_code TEXT NOT NULL,
    asset_tag       TEXT NOT NULL,
    serial_number   TEXT,
    name            TEXT NOT NULL,
    manufacturer    TEXT,
    model_number    TEXT,
    is_outdoor      BOOLEAN NOT NULL DEFAULT false,
    location_notes  TEXT,
    latitude        DOUBLE PRECISION,
    longitude       DOUBLE PRECISION,
    qr_code_payload TEXT,
    rfid_tag        TEXT,
    status          TEXT NOT NULL DEFAULT 'active' CHECK (status IN (
        'planned','active','needs_inspection','under_maintenance',
        'out_of_service','condemned','decommissioned'
    )),
    criticality     TEXT NOT NULL DEFAULT 'medium' CHECK (criticality IN ('critical','high','medium','low')),
    health_score    NUMERIC(5,2) NOT NULL DEFAULT 100.00 CHECK (health_score >= 0 AND health_score <= 100),
    commissioned_date DATE,
    warranty_expiry DATE,
    replacement_due_date DATE,
    replacement_cost NUMERIC(14,2),
    last_inspected_at TIMESTAMPTZ,
    next_inspection_due DATE,
    last_maintenance_at TIMESTAMPTZ,
    next_maintenance_due DATE,
    attributes      JSONB NOT NULL DEFAULT '{}'::jsonb, -- category-specific fields (validated via extension SDK)
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (enterprise_id, unique_asset_code),
    UNIQUE (enterprise_id, asset_tag)
);

CREATE INDEX IF NOT EXISTS idx_assets_site_status ON assets(site_id, status);
CREATE INDEX IF NOT EXISTS idx_assets_type ON assets(asset_type_id);
CREATE INDEX IF NOT EXISTS idx_assets_attributes_gin ON assets USING GIN (attributes);

CREATE TABLE IF NOT EXISTS asset_components (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    asset_id        UUID NOT NULL REFERENCES assets(id) ON DELETE CASCADE,
    component_code  TEXT NOT NULL,
    name            TEXT NOT NULL,
    part_number     TEXT,
    status          TEXT NOT NULL DEFAULT 'active',
    installed_date  DATE,
    attributes      JSONB NOT NULL DEFAULT '{}'::jsonb,
    UNIQUE (asset_id, component_code)
);

CREATE TABLE IF NOT EXISTS asset_relationships (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    source_asset_id UUID NOT NULL REFERENCES assets(id) ON DELETE CASCADE,
    target_asset_id UUID NOT NULL REFERENCES assets(id) ON DELETE CASCADE,
    relationship_type TEXT NOT NULL CHECK (relationship_type IN (
        'feeds_power','supplies_water','cools','serves_space','monitors','backs_up','depends_on','part_of'
    )),
    metadata        JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (source_asset_id, target_asset_id, relationship_type),
    CHECK (source_asset_id <> target_asset_id)
);

CREATE TABLE IF NOT EXISTS asset_lifecycle_events (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    asset_id        UUID NOT NULL REFERENCES assets(id) ON DELETE CASCADE,
    event_type      TEXT NOT NULL,
    title           TEXT NOT NULL,
    description     TEXT,
    performed_by    UUID REFERENCES users(id) ON DELETE SET NULL,
    reference_type  TEXT,
    reference_id    TEXT,
    occurred_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================================
-- 4. CALENDARS, SERVICE CATALOGUE, SLAs, INSPECTIONS & MAINTENANCE
-- ============================================================================

CREATE TABLE IF NOT EXISTS operating_calendars (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    site_id         UUID REFERENCES sites(id) ON DELETE CASCADE,
    name            TEXT NOT NULL,
    timezone        TEXT NOT NULL DEFAULT 'UTC',
    shifts          JSONB NOT NULL DEFAULT '[]'::jsonb,
    holidays        JSONB NOT NULL DEFAULT '[]'::jsonb,
    is_default      BOOLEAN NOT NULL DEFAULT false
);

CREATE TABLE IF NOT EXISTS sla_policies (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    calendar_id     UUID REFERENCES operating_calendars(id) ON DELETE SET NULL,
    code            TEXT NOT NULL,
    name            TEXT NOT NULL,
    priority        TEXT NOT NULL CHECK (priority IN ('critical','high','medium','low')),
    response_minutes INT NOT NULL CHECK (response_minutes > 0),
    resolution_minutes INT NOT NULL CHECK (resolution_minutes > 0),
    escalation_rules JSONB NOT NULL DEFAULT '[]'::jsonb,
    UNIQUE (enterprise_id, code)
);

CREATE TABLE IF NOT EXISTS service_catalogue_items (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    owner_department_id UUID REFERENCES departments(id) ON DELETE SET NULL,
    default_sla_policy_id UUID REFERENCES sla_policies(id) ON DELETE SET NULL,
    code            TEXT NOT NULL,
    name            TEXT NOT NULL,
    category        TEXT NOT NULL,
    description     TEXT,
    requires_approval BOOLEAN NOT NULL DEFAULT false,
    is_active       BOOLEAN NOT NULL DEFAULT true,
    UNIQUE (enterprise_id, code)
);

CREATE TABLE IF NOT EXISTS service_requests (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    request_number  TEXT NOT NULL UNIQUE,
    catalogue_item_id UUID REFERENCES service_catalogue_items(id) ON DELETE SET NULL,
    site_id         UUID NOT NULL REFERENCES sites(id) ON DELETE RESTRICT,
    space_id        UUID REFERENCES spaces(id) ON DELETE SET NULL,
    asset_id        UUID REFERENCES assets(id) ON DELETE SET NULL,
    requested_by    UUID REFERENCES users(id) ON DELETE SET NULL,
    requester_name  TEXT,
    priority        TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('critical','high','medium','low')),
    status          TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','triaged','converted_to_wo','resolved','closed','cancelled')),
    summary         TEXT NOT NULL,
    description     TEXT,
    sla_response_due TIMESTAMPTZ,
    sla_resolution_due TIMESTAMPTZ,
    source_channel  TEXT NOT NULL DEFAULT 'portal',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS checklist_templates (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    asset_type_id   UUID REFERENCES asset_type_definitions(id) ON DELETE SET NULL,
    code            TEXT NOT NULL,
    module_code     TEXT NOT NULL,
    name            TEXT NOT NULL,
    frequency       TEXT NOT NULL CHECK (frequency IN ('daily','weekly','monthly','quarterly','semi_annual','annual','ad_hoc')),
    version         INT NOT NULL DEFAULT 1,
    standard_ref    TEXT,
    items           JSONB NOT NULL DEFAULT '[]'::jsonb,
    is_active       BOOLEAN NOT NULL DEFAULT true,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (enterprise_id, code, version)
);

CREATE TABLE IF NOT EXISTS inspections (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    inspection_number TEXT NOT NULL UNIQUE,
    template_id     UUID REFERENCES checklist_templates(id) ON DELETE SET NULL,
    asset_id        UUID REFERENCES assets(id) ON DELETE SET NULL,
    site_id         UUID NOT NULL REFERENCES sites(id) ON DELETE RESTRICT,
    building_id     UUID REFERENCES buildings(id) ON DELETE SET NULL,
    space_id        UUID REFERENCES spaces(id) ON DELETE SET NULL,
    frequency       TEXT NOT NULL DEFAULT 'monthly',
    responses       JSONB NOT NULL DEFAULT '[]'::jsonb,
    result          TEXT NOT NULL CHECK (result IN ('pass','fail','needs_attention')),
    status          TEXT NOT NULL DEFAULT 'submitted' CHECK (status IN ('draft','submitted','under_review','approved','rejected','rectification_requested')),
    performed_by    UUID REFERENCES users(id) ON DELETE SET NULL,
    reviewed_by     UUID REFERENCES users(id) ON DELETE SET NULL,
    review_notes    TEXT,
    defect_summary  TEXT,
    idempotency_key TEXT UNIQUE,
    submitted_at    TIMESTAMPTZ,
    reviewed_at     TIMESTAMPTZ,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS maintenance_plans (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    asset_id        UUID REFERENCES assets(id) ON DELETE CASCADE,
    asset_type_id   UUID REFERENCES asset_type_definitions(id) ON DELETE CASCADE,
    template_id     UUID REFERENCES checklist_templates(id) ON DELETE SET NULL,
    code            TEXT NOT NULL,
    title           TEXT NOT NULL,
    strategy        TEXT NOT NULL DEFAULT 'preventive' CHECK (strategy IN ('preventive','condition_based','predictive','calibration','statutory')),
    interval_days   INT CHECK (interval_days > 0),
    next_due_date   DATE NOT NULL,
    default_priority TEXT NOT NULL DEFAULT 'medium',
    assigned_department_id UUID REFERENCES departments(id) ON DELETE SET NULL,
    is_active       BOOLEAN NOT NULL DEFAULT true,
    UNIQUE (enterprise_id, code)
);

CREATE TABLE IF NOT EXISTS work_orders (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    work_order_number TEXT NOT NULL UNIQUE,
    work_type       TEXT NOT NULL CHECK (work_type IN ('preventive','corrective','predictive','emergency','calibration','inspection_rectification','project')),
    priority        TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('critical','high','medium','low')),
    status          TEXT NOT NULL DEFAULT 'requested' CHECK (status IN (
        'requested','triaged','assigned','scheduled','in_progress',
        'awaiting_parts','completed','verified','approved','closed','cancelled'
    )),
    site_id         UUID NOT NULL REFERENCES sites(id) ON DELETE RESTRICT,
    building_id     UUID REFERENCES buildings(id) ON DELETE SET NULL,
    space_id        UUID REFERENCES spaces(id) ON DELETE SET NULL,
    asset_id        UUID REFERENCES assets(id) ON DELETE SET NULL,
    service_request_id UUID REFERENCES service_requests(id) ON DELETE SET NULL,
    maintenance_plan_id UUID REFERENCES maintenance_plans(id) ON DELETE SET NULL,
    sla_policy_id   UUID REFERENCES sla_policies(id) ON DELETE SET NULL,
    vendor_id       UUID REFERENCES vendors(id) ON DELETE SET NULL,
    department_id   UUID REFERENCES departments(id) ON DELETE SET NULL,
    created_by      UUID REFERENCES users(id) ON DELETE SET NULL,
    assigned_to     UUID REFERENCES users(id) ON DELETE SET NULL,
    approved_by     UUID REFERENCES users(id) ON DELETE SET NULL,
    title           TEXT NOT NULL,
    description     TEXT,
    root_cause      TEXT,
    resolution_notes TEXT,
    estimated_cost  NUMERIC(14,2) NOT NULL DEFAULT 0,
    actual_cost     NUMERIC(14,2) NOT NULL DEFAULT 0,
    currency        TEXT NOT NULL DEFAULT 'USD',
    scheduled_start TIMESTAMPTZ,
    sla_response_due TIMESTAMPTZ,
    sla_resolution_due TIMESTAMPTZ,
    responded_at    TIMESTAMPTZ,
    completed_at    TIMESTAMPTZ,
    closed_at       TIMESTAMPTZ,
    origin          TEXT NOT NULL DEFAULT 'human' CHECK (origin IN ('human','pm_scheduler','telemetry_rule','ai_l3_auto','ai_approved')),
    idempotency_key TEXT UNIQUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_work_orders_site_status ON work_orders(site_id, status);
CREATE INDEX IF NOT EXISTS idx_work_orders_sla_due ON work_orders(sla_resolution_due) WHERE status NOT IN ('closed','cancelled');

CREATE TABLE IF NOT EXISTS compliance_certificates (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    certificate_number TEXT NOT NULL UNIQUE,
    certificate_type TEXT NOT NULL,
    asset_id        UUID REFERENCES assets(id) ON DELETE SET NULL,
    site_id         UUID NOT NULL REFERENCES sites(id) ON DELETE RESTRICT,
    reference_type  TEXT NOT NULL,
    reference_id    UUID,
    standard_code   TEXT NOT NULL,
    issue_date      DATE NOT NULL,
    expiry_date     DATE NOT NULL,
    issued_by       UUID REFERENCES users(id) ON DELETE SET NULL,
    approved_by     UUID REFERENCES users(id) ON DELETE SET NULL,
    verification_hash TEXT NOT NULL,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================================
-- 5. TELEMETRY, EVENTS, ALERTS & INCIDENTS
-- ============================================================================

CREATE TABLE IF NOT EXISTS telemetry_sources (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    site_id         UUID REFERENCES sites(id) ON DELETE SET NULL,
    code            TEXT NOT NULL,
    name            TEXT NOT NULL,
    protocol        TEXT NOT NULL CHECK (protocol IN ('rest','mqtt','bacnet_bridge','modbus_bridge','opc_ua_bridge','webhook','manual')),
    api_key_hash    TEXT,
    is_read_only    BOOLEAN NOT NULL DEFAULT true, -- DEC-003 / L5 physical control safety default
    is_active       BOOLEAN NOT NULL DEFAULT true,
    UNIQUE (enterprise_id, code)
);

CREATE TABLE IF NOT EXISTS operational_events (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    source_id       UUID REFERENCES telemetry_sources(id) ON DELETE SET NULL,
    site_id         UUID REFERENCES sites(id) ON DELETE SET NULL,
    asset_id        UUID REFERENCES assets(id) ON DELETE SET NULL,
    event_type      TEXT NOT NULL,
    severity        TEXT NOT NULL CHECK (severity IN ('critical','high','medium','low','info')),
    fingerprint     TEXT NOT NULL, -- used for deterministic deduplication
    payload         JSONB NOT NULL DEFAULT '{}'::jsonb,
    occurred_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
    ingested_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_events_fingerprint_time ON operational_events(fingerprint, occurred_at DESC);

CREATE TABLE IF NOT EXISTS alerts (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    site_id         UUID REFERENCES sites(id) ON DELETE SET NULL,
    asset_id        UUID REFERENCES assets(id) ON DELETE SET NULL,
    fingerprint     TEXT NOT NULL,
    title           TEXT NOT NULL,
    message         TEXT,
    severity        TEXT NOT NULL CHECK (severity IN ('critical','high','medium','low')),
    priority_score  NUMERIC(6,2) NOT NULL DEFAULT 50,
    status          TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','acknowledged','suppressed','in_progress','resolved','closed')),
    occurrence_count INT NOT NULL DEFAULT 1,
    linked_work_order_id UUID REFERENCES work_orders(id) ON DELETE SET NULL,
    first_seen_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
    last_seen_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
    resolved_at     TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_alerts_open_priority ON alerts(status, priority_score DESC);

-- ============================================================================
-- 6. AI GOVERNANCE, L0-L5 POLICY ENGINE & KNOWLEDGE BASE (DEC-003)
-- ============================================================================

CREATE TABLE IF NOT EXISTS ai_policies (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    action_type     TEXT NOT NULL,
    risk_class      TEXT NOT NULL CHECK (risk_class IN ('low','medium','high','critical','safety_critical')),
    authority_level TEXT NOT NULL CHECK (authority_level IN ('L0','L1','L2','L3','L4','L5')),
    required_permission TEXT NOT NULL,
    approver_role_code TEXT,
    requires_evidence BOOLEAN NOT NULL DEFAULT true,
    max_daily_executions INT,
    is_enabled      BOOLEAN NOT NULL DEFAULT true,
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (enterprise_id, action_type)
);

CREATE TABLE IF NOT EXISTS ai_recommendations (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    capability      TEXT NOT NULL CHECK (capability IN ('operational','maintenance','workflow','knowledge')),
    target_entity_type TEXT NOT NULL,
    target_entity_id TEXT NOT NULL,
    authority_level TEXT NOT NULL CHECK (authority_level IN ('L0','L1','L2','L3','L4','L5')),
    proposed_action TEXT NOT NULL,
    rationale       TEXT NOT NULL,
    evidence        JSONB NOT NULL DEFAULT '[]'::jsonb,
    confidence      NUMERIC(4,3) CHECK (confidence >= 0 AND confidence <= 1),
    model_id        TEXT NOT NULL, -- 'deterministic-fallback' or e.g. 'googleai/gemini-2.5-flash'
    status          TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected','executed','overridden','expired')),
    decided_by      UUID REFERENCES users(id) ON DELETE SET NULL,
    feedback_rating INT CHECK (feedback_rating IN (-1, 1)),
    feedback_notes  TEXT,
    idempotency_key TEXT UNIQUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    decided_at      TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS ai_action_logs (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    recommendation_id UUID REFERENCES ai_recommendations(id) ON DELETE SET NULL,
    action_type     TEXT NOT NULL,
    authority_level TEXT NOT NULL CHECK (authority_level IN ('L0','L1','L2','L3','L4','L5')),
    decision        TEXT NOT NULL CHECK (decision IN ('allowed','requires_approval','blocked','fallback_used','failed')),
    reason          TEXT NOT NULL,
    model_id        TEXT,
    tokens_used     INT NOT NULL DEFAULT 0,
    estimated_cost_usd NUMERIC(10,6) NOT NULL DEFAULT 0,
    actor_user_id   UUID REFERENCES users(id) ON DELETE SET NULL,
    idempotency_key TEXT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS knowledge_documents (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    doc_type        TEXT NOT NULL CHECK (doc_type IN ('sop','oem_manual','compliance_code','policy','rca_report','faq')),
    title           TEXT NOT NULL,
    source_ref      TEXT,
    version         TEXT NOT NULL DEFAULT '1.0',
    content         TEXT NOT NULL,
    search_vector   TSVECTOR GENERATED ALWAYS AS (to_tsvector('english', coalesce(title,'') || ' ' || coalesce(content,''))) STORED,
    is_active       BOOLEAN NOT NULL DEFAULT true,
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_knowledge_fts ON knowledge_documents USING GIN (search_vector);

-- ============================================================================
-- 7. SPARE PARTS, EHS / PTW, UTILITIES & CROSS-DEPT WORKFLOWS
-- ============================================================================

CREATE TABLE IF NOT EXISTS spare_parts (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    site_id         UUID NOT NULL REFERENCES sites(id) ON DELETE CASCADE,
    sku             TEXT NOT NULL,
    name            TEXT NOT NULL,
    category        TEXT,
    qty_on_hand     NUMERIC(12,2) NOT NULL DEFAULT 0,
    reorder_point   NUMERIC(12,2) NOT NULL DEFAULT 0,
    unit_cost       NUMERIC(12,2) NOT NULL DEFAULT 0,
    UNIQUE (site_id, sku)
);

CREATE TABLE IF NOT EXISTS ehs_incidents (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    incident_number TEXT NOT NULL UNIQUE,
    site_id         UUID NOT NULL REFERENCES sites(id) ON DELETE RESTRICT,
    space_id        UUID REFERENCES spaces(id) ON DELETE SET NULL,
    incident_type   TEXT NOT NULL CHECK (incident_type IN ('injury','near_miss','hazard','environmental','fire','security','property_damage')),
    severity        TEXT NOT NULL CHECK (severity IN ('critical','high','medium','low')),
    status          TEXT NOT NULL DEFAULT 'reported' CHECK (status IN ('reported','investigating','capa_open','closed')),
    summary         TEXT NOT NULL,
    description     TEXT,
    reported_by     UUID REFERENCES users(id) ON DELETE SET NULL,
    occurred_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS permits_to_work (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    permit_number   TEXT NOT NULL UNIQUE,
    work_order_id   UUID REFERENCES work_orders(id) ON DELETE SET NULL,
    site_id         UUID NOT NULL REFERENCES sites(id) ON DELETE RESTRICT,
    permit_type     TEXT NOT NULL CHECK (permit_type IN ('hot_work','electrical_loto','confined_space','work_at_height','excavation','chemical')),
    status          TEXT NOT NULL DEFAULT 'requested' CHECK (status IN ('requested','approved','active','suspended','closed','rejected')),
    requested_by    UUID REFERENCES users(id) ON DELETE SET NULL,
    approved_by     UUID REFERENCES users(id) ON DELETE SET NULL,
    valid_from      TIMESTAMPTZ NOT NULL,
    valid_until     TIMESTAMPTZ NOT NULL,
    safety_controls JSONB NOT NULL DEFAULT '[]'::jsonb,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS utility_meters (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    site_id         UUID NOT NULL REFERENCES sites(id) ON DELETE CASCADE,
    asset_id        UUID REFERENCES assets(id) ON DELETE SET NULL,
    meter_code      TEXT NOT NULL,
    utility_type    TEXT NOT NULL CHECK (utility_type IN ('electricity','water','gas','solar_generation','chilled_water','diesel')),
    unit            TEXT NOT NULL, -- kWh, m3, L
    carbon_factor_kg_per_unit NUMERIC(10,5) DEFAULT 0,
    UNIQUE (site_id, meter_code)
);

CREATE TABLE IF NOT EXISTS meter_readings (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    meter_id        UUID NOT NULL REFERENCES utility_meters(id) ON DELETE CASCADE,
    reading_value   NUMERIC(16,4) NOT NULL,
    recorded_at     TIMESTAMPTZ NOT NULL,
    source          TEXT NOT NULL DEFAULT 'manual',
    anomaly_flag    BOOLEAN NOT NULL DEFAULT false,
    UNIQUE (meter_id, recorded_at)
);

CREATE TABLE IF NOT EXISTS workflow_playbooks (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    code            TEXT NOT NULL,
    name            TEXT NOT NULL,
    domain          TEXT NOT NULL,
    trigger_event   TEXT NOT NULL,
    steps           JSONB NOT NULL DEFAULT '[]'::jsonb, -- Trigger->Detection->Analysis->Risk->Rec->Approval->Coord->Exec->Verify->Outcome
    ai_max_authority TEXT NOT NULL DEFAULT 'L2' CHECK (ai_max_authority IN ('L0','L1','L2','L3','L4','L5')),
    is_active       BOOLEAN NOT NULL DEFAULT true,
    UNIQUE (enterprise_id, code)
);

-- ============================================================================
-- 8. INTEGRATIONS OUTBOX, IDEMPOTENCY & APPEND-ONLY HASH-CHAINED AUDIT LOG
-- ============================================================================

CREATE TABLE IF NOT EXISTS outbox_events (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enterprise_id   UUID NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    event_type      TEXT NOT NULL,
    aggregate_type  TEXT NOT NULL,
    aggregate_id    TEXT NOT NULL,
    payload         JSONB NOT NULL,
    status          TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','processing','delivered','dead_letter')),
    attempts        INT NOT NULL DEFAULT 0,
    next_retry_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
    last_error      TEXT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS idempotency_keys (
    key             TEXT PRIMARY KEY,
    scope           TEXT NOT NULL,
    response_code   INT,
    response_body   JSONB,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    expires_at      TIMESTAMPTZ NOT NULL DEFAULT (now() + interval '7 days')
);

CREATE TABLE IF NOT EXISTS audit_logs (
    id              BIGSERIAL PRIMARY KEY,
    enterprise_id   UUID REFERENCES enterprises(id) ON DELETE SET NULL,
    occurred_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
    actor_user_id   UUID REFERENCES users(id) ON DELETE SET NULL,
    actor_name      TEXT NOT NULL,
    actor_role      TEXT NOT NULL,
    action          TEXT NOT NULL,
    entity_type     TEXT NOT NULL,
    entity_id       TEXT NOT NULL,
    details         TEXT NOT NULL,
    diff_json       JSONB,
    ip_address      TEXT,
    prev_hash       TEXT NOT NULL,
    entry_hash      TEXT NOT NULL UNIQUE
);

-- Enforce append-only semantics on audit_logs
CREATE OR REPLACE FUNCTION prevent_audit_log_mutation()
RETURNS TRIGGER AS $$
BEGIN
    RAISE EXCEPTION 'audit_logs is append-only; % is prohibited', TG_OP;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_audit_logs_no_update ON audit_logs;
CREATE TRIGGER trg_audit_logs_no_update
    BEFORE UPDATE OR DELETE ON audit_logs
    FOR EACH ROW EXECUTE FUNCTION prevent_audit_log_mutation();

COMMIT;
