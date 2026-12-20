-- NexusFM AI — Representative Enterprise Seed (DEC-001, DEC-002, DEC-003)
-- Idempotent seed script using ON CONFLICT DO NOTHING where appropriate.

BEGIN;

-- 1. Single Enterprise (DEC-001)
INSERT INTO enterprises (id, code, name, default_currency, default_timezone)
VALUES (
    '00000000-0000-0000-0000-000000000001',
    'NEXUS-DEMO',
    'NexusGlobal Representative Enterprise',
    'USD',
    'UTC'
)
ON CONFLICT (code) DO NOTHING;

-- 2. Roles
INSERT INTO roles (enterprise_id, code, name, access_level, permissions, description) VALUES
('00000000-0000-0000-0000-000000000001','admin','System Administrator','Super Administrator',ARRAY['full-access'],'Enterprise governance, extensions, and policy administration'),
('00000000-0000-0000-0000-000000000001','facility-manager','Facility Manager','Managerial Oversight',ARRAY['view:dashboard','view:assets','edit:assets','approve:inspection','create:maintenance','approve:maintenance','view:audit-logs','approve:ai-l4'],'Multi-site operations, SLA, and L4 AI approvals'),
('00000000-0000-0000-0000-000000000001','fire-safety-manager','Fire Safety Manager','Managerial Oversight',ARRAY['view:dashboard','view:assets','approve:inspection','create:maintenance','approve:maintenance','generate:certificates','view:audit-logs'],'Fire life-safety oversight and statutory sign-off'),
('00000000-0000-0000-0000-000000000001','ehs-manager','EHS Manager','Managerial Oversight',ARRAY['view:dashboard','view:assets','view:compliance','approve:ptw','view:audit-logs'],'EHS, Permit-to-Work, and regulatory evidence'),
('00000000-0000-0000-0000-000000000001','technician','Field Technician','Field Operations',ARRAY['view:dashboard','view:assets','scan:qr','create:inspection','create:maintenance','submit:facility-checklist'],'On-site inspections, maintenance execution, offline mobile'),
('00000000-0000-0000-0000-000000000001','auditor','Independent Auditor','Independent Audit',ARRAY['view:dashboard','view:compliance','view:assets','view:certificates','view:audit-logs','export:reports'],'Read-only audit and compliance verification'),
('00000000-0000-0000-0000-000000000001','executive','Executive (CRO)','Executive C-Suite',ARRAY['view:dashboard','view:executive-dashboard','view:compliance','export:reports'],'Portfolio intelligence and executive briefings')
ON CONFLICT (enterprise_id, code) DO NOTHING;

-- 3. Departments
INSERT INTO departments (enterprise_id, code, name, department_type) VALUES
('00000000-0000-0000-0000-000000000001','ENG','Engineering & Maintenance','engineering'),
('00000000-0000-0000-0000-000000000001','FLS','Fire & Life Safety','fire_life_safety'),
('00000000-0000-0000-0000-000000000001','EHS','Environmental Health & Safety','ehs'),
('00000000-0000-0000-0000-000000000001','HK','Housekeeping & Soft FM','housekeeping'),
('00000000-0000-0000-0000-000000000001','SEC','Physical Security','security'),
('00000000-0000-0000-0000-000000000001','PROC','Procurement & Supply Chain','procurement'),
('00000000-0000-0000-0000-000000000001','FIN','Finance & Commercial','finance'),
('00000000-0000-0000-0000-000000000001','SUST','Sustainability & Utilities','sustainability')
ON CONFLICT (enterprise_id, code) DO NOTHING;

-- 4. Portfolio & Sites (DEC-002 generic multi-site)
INSERT INTO portfolios (id, enterprise_id, code, name, region)
VALUES ('00000000-0000-0000-0000-000000000010','00000000-0000-0000-0000-000000000001','GLOBAL-CORE','Global Core Operations Portfolio','Global')
ON CONFLICT (enterprise_id, code) DO NOTHING;

INSERT INTO sites (id, enterprise_id, portfolio_id, code, name, site_type, country_code, state_province, city, jurisdiction_id, timezone, gross_area_sqm) VALUES
('00000000-0000-0000-0000-000000000101','00000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000010','BLR-01','Bangalore Tech Campus','campus','IND','Karnataka','Bengaluru','IND-KA-BLR','Asia/Kolkata',42000),
('00000000-0000-0000-0000-000000000102','00000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000010','MUM-02','Mumbai Manufacturing Plant','plant','IND','Maharashtra','Navi Mumbai','IND-MH-MUM','Asia/Kolkata',68000),
('00000000-0000-0000-0000-000000000103','00000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000010','LDN-03','London City HQ','office','GBR','England','London','GBR-ENG-LDN','Europe/London',18500)
ON CONFLICT (enterprise_id, code) DO NOTHING;

-- 5. Extensible Asset Type Definitions (Proves DEC-002 extensibility with zero core code changes)
INSERT INTO asset_type_definitions (enterprise_id, code, name, domain, is_core, default_pm_interval_days, default_criticality, safety_critical, attribute_schema) VALUES
('00000000-0000-0000-0000-000000000001','fire_extinguisher','Portable Fire Extinguisher','fire_life_safety',true,30,'high',true,
 '{"fields":[{"key":"agentType","label":"Agent Type","type":"enum","options":["abc_powder","co2","water","foam","clean_agent","wet_chemical"],"required":true},{"key":"capacity","label":"Capacity","type":"string","required":true},{"key":"pressureRatingBar","label":"Pressure Rating (bar)","type":"number"},{"key":"nextHydroTestDue","label":"Next Hydro Test Due","type":"date"}]}'::jsonb),
('00000000-0000-0000-0000-000000000001','chiller','HVAC Water-Cooled Chiller','hvac',false,90,'critical',false,
 '{"fields":[{"key":"coolingCapacityTR","label":"Cooling Capacity (TR)","type":"number","required":true},{"key":"refrigerantType","label":"Refrigerant","type":"string"},{"key":"compressorType","label":"Compressor Type","type":"string"}]}'::jsonb),
('00000000-0000-0000-0000-000000000001','transformer','Power Distribution Transformer','electrical',false,180,'critical',true,
 '{"fields":[{"key":"ratingKVA","label":"Rating (kVA)","type":"number","required":true},{"key":"primaryVoltageKV","label":"Primary Voltage (kV)","type":"number"},{"key":"oilType","label":"Dielectric Oil","type":"string"}]}'::jsonb),
('00000000-0000-0000-0000-000000000001','elevator','Passenger Lift / Elevator','vertical_transport',false,30,'critical',true,
 '{"fields":[{"key":"ratedLoadKg","label":"Rated Load (kg)","type":"number","required":true},{"key":"floorsServed","label":"Floors Served","type":"number"},{"key":"rescueDevicePresent","label":"ARD Installed","type":"boolean"}]}'::jsonb),
('00000000-0000-0000-0000-000000000001','coffee_machine','Commercial Coffee Machine','soft_fm_equipment',false,30,'low',false,
 '{"fields":[{"key":"boilerCapacityL","label":"Boiler Capacity (L)","type":"number"},{"key":"beanHopperCount","label":"Hopper Count","type":"number"},{"key":"filterLastChanged","label":"Water Filter Changed","type":"date"}]}'::jsonb),
('00000000-0000-0000-0000-000000000001','water_dispenser','Drinking Water Dispenser','soft_fm_equipment',false,30,'low',false,
 '{"fields":[{"key":"filtrationType","label":"Filtration Type","type":"enum","options":["RO","UV","UF","RO+UV"]},{"key":"tankCapacityL","label":"Tank Capacity (L)","type":"number"},{"key":"tdsReadingPpm","label":"Last TDS (ppm)","type":"number"}]}'::jsonb),
('00000000-0000-0000-0000-000000000001','ev_charger','Outdoor EV Charging Station','ev_charging',false,90,'medium',false,
 '{"fields":[{"key":"maxPowerKW","label":"Max Power (kW)","type":"number","required":true},{"key":"connectorType","label":"Connector","type":"enum","options":["CCS2","Type2","CHAdeMO"]}]}'::jsonb)
ON CONFLICT (enterprise_id, code, version) DO NOTHING;

-- 6. Default SLA Policies
INSERT INTO sla_policies (enterprise_id, code, name, priority, response_minutes, resolution_minutes, escalation_rules) VALUES
('00000000-0000-0000-0000-000000000001','SLA-P1','Critical Life-Safety / Outage','critical',15,120,'[{"afterMinutes":10,"notifyRole":"facility-manager"},{"afterMinutes":30,"notifyRole":"executive"}]'::jsonb),
('00000000-0000-0000-0000-000000000001','SLA-P2','High Operational Impact','high',60,480,'[{"afterMinutes":45,"notifyRole":"facility-manager"}]'::jsonb),
('00000000-0000-0000-0000-000000000001','SLA-P3','Standard Maintenance','medium',240,1440,'[]'::jsonb),
('00000000-0000-0000-0000-000000000001','SLA-P4','Low / Routine Request','low',1440,4320,'[]'::jsonb)
ON CONFLICT (enterprise_id, code) DO NOTHING;

-- 7. Default AI Authority Policy Matrix (DEC-003)
INSERT INTO ai_policies (enterprise_id, action_type, risk_class, authority_level, required_permission, approver_role_code, requires_evidence, max_daily_executions) VALUES
('00000000-0000-0000-0000-000000000001','read_telemetry_summary','low','L0','view:dashboard',NULL,false,NULL),
('00000000-0000-0000-0000-000000000001','recommend_maintenance','low','L1','view:assets',NULL,true,NULL),
('00000000-0000-0000-0000-000000000001','answer_knowledge_query','low','L1','view:dashboard',NULL,true,NULL),
('00000000-0000-0000-0000-000000000001','draft_pm_plan_update','medium','L2','create:maintenance','facility-manager',true,50),
('00000000-0000-0000-0000-000000000001','deduplicate_alert','low','L3','view:dashboard',NULL,true,500),
('00000000-0000-0000-0000-000000000001','create_routine_work_order','low','L3','create:maintenance',NULL,true,100),
('00000000-0000-0000-0000-000000000001','route_low_risk_task','low','L3','create:maintenance',NULL,true,200),
('00000000-0000-0000-0000-000000000001','escalate_sla_breach','medium','L3','view:dashboard',NULL,true,100),
('00000000-0000-0000-0000-000000000001','create_purchase_requisition','high','L4','create:procurement','facility-manager',true,20),
('00000000-0000-0000-0000-000000000001','approve_vendor_dispatch_emergency','high','L4','approve:maintenance','facility-manager',true,20),
('00000000-0000-0000-0000-000000000001','decommission_asset','high','L4','edit:assets','facility-manager',true,10),
('00000000-0000-0000-0000-000000000001','commit_financial_spend','critical','L5','full-access',NULL,true,0),
('00000000-0000-0000-0000-000000000001','control_fire_safety_system','safety_critical','L5','full-access',NULL,true,0),
('00000000-0000-0000-0000-000000000001','control_hvac_physical_actuator','safety_critical','L5','full-access',NULL,true,0),
('00000000-0000-0000-0000-000000000001','modify_access_control_doors','safety_critical','L5','full-access',NULL,true,0)
ON CONFLICT (enterprise_id, action_type) DO NOTHING;

-- 8. Sample Knowledge Documents for Enterprise Knowledge Intelligence
INSERT INTO knowledge_documents (enterprise_id, doc_type, title, source_ref, version, content) VALUES
('00000000-0000-0000-0000-000000000001','sop','Server Room HVAC Failure Response SOP','SOP-HVAC-001','2.1',
 'If supply air temperature exceeds 26C in a critical server room: (1) Verify BMS telemetry and confirm sensor calibration. (2) Notify Facilities & IT Operations immediately under SLA-P1 (15 min response). (3) Engage standby CRAC unit manually by authorized engineer; AI must NOT issue direct actuator commands. (4) Raise emergency corrective work order if primary chiller trips.'),
('00000000-0000-0000-0000-000000000001','compliance_code','Portable Fire Extinguisher Inspection Standard','IS-2190 / NFPA-10','1.0',
 'Monthly visual inspections verify accessibility, pressure gauge in green band, intact safety pin and tamper seal, clear nameplate, hose condition, and absence of physical damage or corrosion. Any failed extinguisher requires immediate rectification work order and Fire Safety Manager sign-off before closure.'),
('00000000-0000-0000-0000-000000000001','sop','Coffee Machine & Water Dispenser Hygiene SOP','SOP-SOFTFM-014','1.3',
 'Daily rinse and drip-tray sanitization by pantry staff. Monthly TDS check on water dispensers (<150 ppm target) and filter life verification. Repeated leakage or electrical trip automatically escalates to Engineering for lockout/tagout inspection.')
ON CONFLICT DO NOTHING;

COMMIT;
