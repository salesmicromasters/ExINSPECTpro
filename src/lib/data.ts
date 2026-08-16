import type { Asset, Inspection, Alert, ChecklistItem } from '@/lib/types';

export const assets: any[] = [
  { id: '1', type: 'hydrant', code: 'HYD-001', location: { country: 'India', city: 'Bengaluru', facility: 'Campus', siteId: 'BLR-CAMPUS', siteName: 'Bangalore Tech Campus', building: 'Tower A', floor: 'Ground Floor', zone: 'Gate A' }, status: 'active' },
  { id: '2', type: 'pump', code: 'PMP-001', location: { country: 'India', city: 'Bengaluru', facility: 'Campus', siteId: 'BLR-CAMPUS', siteName: 'Bangalore Tech Campus', building: 'Utility Complex', floor: 'Ground Floor', zone: 'Pump House 1' }, status: 'active' },
  { id: '3', type: 'sprinkler', code: 'SPK-L1-01', location: { country: 'India', city: 'Bengaluru', facility: 'Campus', siteId: 'BLR-CAMPUS', siteName: 'Bangalore Tech Campus', building: 'Tower A', floor: 'Floor 1', zone: 'Zone A' }, status: 'needs_inspection' },
  { id: '4', type: 'hose_reel', code: 'HREEL-005', location: { country: 'India', city: 'Bengaluru', facility: 'Campus', siteId: 'BLR-CAMPUS', siteName: 'Bangalore Tech Campus', building: 'Tower A', floor: 'Basement 1', zone: 'Basement 1' }, status: 'active' },
];

export const inspections: any[] = [
  { id: '1', assetCode: 'HYD-001', performedBy: 'John Doe', completedAt: '2025-10-19 10:30', status: 'submitted' },
  { id: '2', assetCode: 'PMP-001', performedBy: 'Jane Smith', completedAt: '2025-10-19 09:45', status: 'approved' },
  { id: '3', assetCode: 'SPK-L1-01', performedBy: 'John Doe', completedAt: '2025-10-18 14:00', status: 'approved' },
];

export const alerts: Alert[] = [
  { id: '1', title: 'Hydrant pressure below threshold', severity: 'critical', assetCode: 'HYD-001', status: 'open' },
  { id: '2', title: 'Pump battery backup low', severity: 'high', assetCode: 'PMP-001', status: 'in-progress' },
  { id: '3', title: 'Sprinkler head damaged', severity: 'medium', assetCode: 'SPK-L1-01', status: 'closed' },
];

export const hydrantChecklist: ChecklistItem[] = [
  { id: "fh_valve_op", label: "Valve opens smoothly", type: "boolean" },
  { id: "fh_pressure", label: "Pressure gauge > 7 bar", type: "boolean" },
  { id: "fh_hose_coupling", label: "Hose coupling intact", type: "boolean" },
  { id: "fh_signage", label: "Signage visible", type: "boolean" },
  { id: "fh_area_clear", label: "Area clear of obstructions", type: "boolean" },
];

export const pumpHouseChecklist: ChecklistItem[] = [
    { id: 'ph_auto_mode', label: 'Verify system is in Auto mode', type: 'boolean' },
    { id: 'ph_battery_backup', label: 'Check battery backup voltage', type: 'numeric' },
    { id: 'ph_controller_status', label: 'Confirm controller status is normal', type: 'boolean' },
    { id: 'ph_diesel_level', label: 'Check diesel fuel level for pump', type: 'numeric' },
    { id: 'ph_last_test_date', label: 'Log last test date', type: 'text' },
];

export const sprinklerChecklist: ChecklistItem[] = [
    { id: 'sp_head_condition', label: 'Inspect sprinkler heads for damage or paint', type: 'boolean' },
    { id: 'sp_pipe_leaks', label: 'Check pipes for leaks or corrosion', type: 'boolean' },
    { id: 'sp_pressure_gauge', label: 'Verify pressure gauge is in the green zone', type: 'boolean' },
    { id: 'sp_control_valve', label: 'Ensure control valve is open and locked', type: 'boolean' },
];

export const wetRiserChecklist: ChecklistItem[] = [
    { id: 'wr_inlet_condition', label: 'Inspect inlet connections for damage', type: 'boolean' },
    { id: 'wr_outlet_valves', label: 'Check outlet valves on all floors', type: 'boolean' },
    { id: 'wr_pressure_reading', label: 'Log pressure reading at the top floor', type: 'numeric' },
    { id: 'wr_pipe_integrity', label: 'Inspect piping for leaks or damage', type: 'boolean' },
];

export const hoseReelChecklist: ChecklistItem[] = [
    { id: 'hr_nozzle_condition', label: 'Check nozzle for correct spray pattern', type: 'boolean' },
    { id: 'hr_hose_condition', label: 'Inspect hose for cracks or kinks', type: 'boolean' },
    { id: 'hr_drum_rotation', label: 'Ensure drum rotates freely', type: 'boolean' },
    { id: 'hr_water_flow', label: 'Test water flow and pressure', type: 'boolean' },
];

export const valvesChecklist: ChecklistItem[] = [
    { id: 'v_valve_open', label: 'Verify all sectional valves are in the open position', type: 'boolean' },
    { id: 'v_valve_locked', label: 'Check that valves are locked or supervised', type: 'boolean' },
    { id: 'v_accessibility', label: 'Ensure valves are accessible and not obstructed', type: 'boolean' },
    { id: 'v_labeling', label: 'Confirm correct labeling of valves', type: 'boolean' },
];

export const waterTankChecklist: ChecklistItem[] = [
    { id: 'wt_water_level', label: 'Check water level is full', type: 'boolean' },
    { id: 'wt_tank_integrity', label: 'Inspect tank for leaks or corrosion', type: 'boolean' },
    { id: 'wt_inlet_valve', label: 'Verify ballcock/inlet valve is working', type: 'boolean' },
    { id: 'wt_overflow_pipe', label: 'Ensure overflow pipe is clear', type: 'boolean' },
];

export const yardHydrantChecklist: ChecklistItem[] = [
    { id: 'yh_accessibility', label: 'Ensure hydrant is accessible to fire brigade', type: 'boolean' },
    { id: 'yh_outlet_caps', label: 'Check that outlet caps are in place and not damaged', type: 'boolean' },
    { id: 'yh_drainage', label: 'Verify proper drainage around the hydrant', type: 'boolean' },
    { id: 'yh_physical_damage', label: 'Inspect for any physical damage from vehicles', type: 'boolean' },
];

export const fireExtinguisherChecklist: ChecklistItem[] = [
  { id: 'fe_visible_accessible', label: 'Visible & Accessible', type: 'boolean' },
  { id: 'fe_correct_height', label: 'Mounted at correct height', type: 'boolean' },
  { id: 'fe_mounting_brackets', label: 'Mounting brackets & support secure', type: 'boolean' },
  { id: 'fe_pressure_gauge', label: 'Pressure gauge in correct zone', type: 'boolean' },
  { id: 'fe_safety_pin', label: 'Safety pin & tamper seal intact', type: 'boolean' },
  { id: 'fe_nozzle_ok', label: 'Nozzle & hose unobstructed', type: 'boolean' },
  { id: 'fe_label_legible', label: 'Label & instructions legible', type: 'boolean' },
  { id: 'fe_weight_match', label: 'Weight matches label', type: 'boolean' },
  { id: 'fe_seal_intact', label: 'Seal intact', type: 'boolean' },
];


export const complianceData = [
  { month: 'Jan', score: 85 },
  { month: 'Feb', score: 88 },
  { month: 'Mar', score: 86 },
  { month: 'Apr', score: 90 },
  { month: 'May', score: 91 },
  { month: 'Jun', score: 89 },
  { month: 'Jul', score: 92 },
  { month: 'Aug', score: 93 },
  { month: 'Sep', score: 91 },
  { month: 'Oct', score: 92 },
];

export const visitorDailyChecks: ChecklistItem[] = [
    { id: 'visitor_log_review', label: 'Review visitor log for discrepancies', type: 'boolean' },
    { id: 'badge_check', label: 'Ensure all returned badges are accounted for', type: 'boolean' },
    { id: 'reception_area_tidy', label: 'Reception area is clean and presentable', type: 'boolean' },
];

export const visitorWeeklyChecks: ChecklistItem[] = [
    { id: 'badge_inventory', label: 'Conduct inventory of visitor badges', type: 'numeric' },
    { id: 'system_backup', label: 'Backup visitor management system data', type: 'boolean' },
];

export const visitorMonthlyChecks: ChecklistItem[] = [
    { id: 'report_summary', label: 'Generate and review monthly visitor report', type: 'boolean' },
    { id: 'access_card_audit', label: 'Audit long-term visitor access cards', type: 'boolean' },
];

// General Admin - Pantry Checks
export const pantryDailyChecks: ChecklistItem[] = [
    { id: 'pantry_stock_levels', label: 'Verify pantry stock levels (tea, coffee, sugar, milk, snacks)', type: 'boolean' },
    { id: 'pantry_expiry_dates', label: 'Check expiry dates of consumables', type: 'boolean' },
    { id: 'pantry_clean_coffee_machine', label: 'Clean coffee vending machine tray and nozzle', type: 'boolean' },
    { id: 'pantry_refill_water', label: 'Refill water dispensers and log quantity', type: 'text' },
    { id: 'pantry_fridge_cleanliness', label: 'Inspect refrigerator cleanliness and temperature', type: 'boolean' },
    { id: 'pantry_counters_hygiene', label: 'Confirm hygiene of pantry counters and sink', type: 'boolean' },
    { id: 'pantry_submit_report', label: 'Submit pantry report with photos and comments', type: 'boolean' },
];

export const pantryWeeklyChecks: ChecklistItem[] = [
    { id: 'pantry_deep_clean_appliances', label: 'Deep clean pantry appliances (microwave, fridge, vending machine)', type: 'boolean' },
    { id: 'pantry_check_inventory', label: 'Check inventory against consumption logs', type: 'boolean' },
    { id: 'pantry_inspect_pest_control', label: 'Inspect pest control status', type: 'boolean' },
    { id: 'pantry_submit_weekly_audit', label: 'Submit weekly pantry audit', type: 'boolean' },
];

// General Admin - Mailroom Audits
export const mailroomDailyChecks: ChecklistItem[] = [
    { id: 'mailroom_clear_incoming', label: 'Clear incoming mail and courier packages', type: 'boolean' },
    { id: 'mailroom_log_delivery', label: 'Log sender, recipient, and delivery time', type: 'boolean' },
    { id: 'mailroom_verify_handover', label: 'Verify recipient handover and signature', type: 'boolean' },
    { id: 'mailroom_check_cleanliness', label: 'Check mailroom cleanliness and organization', type: 'boolean' },
    { id: 'mailroom_submit_report', label: 'Submit mailroom report', type: 'boolean' },
];

export const mailroomWeeklyChecks: ChecklistItem[] = [
    { id: 'mailroom_audit_logbook', label: 'Audit courier logbook entries', type: 'boolean' },
    { id: 'mailroom_verify_undelivered', label: 'Verify undelivered items and escalation status', type: 'boolean' },
    { id: 'mailroom_inspect_equipment', label: 'Inspect mailroom equipment (scanner, weighing scale)', type: 'boolean' },
    { id: 'mailroom_submit_audit_report', label: 'Submit mailroom audit report', type: 'boolean' },
];

// General Admin - Asset Tagging
export const assetTaggingDailyChecks: ChecklistItem[] = [
    { id: 'asset_tag_new', label: 'Tag new assets with QR/barcode labels', type: 'boolean' },
    { id: 'asset_verify_details', label: 'Verify asset details in registry (type, location, owner)', type: 'boolean' },
    { id: 'asset_check_condition', label: 'Check physical condition of tagged assets', type: 'boolean' },
    { id: 'asset_submit_report', label: 'Submit asset tagging report', type: 'boolean' },
];

export const assetTaggingMonthlyChecks: ChecklistItem[] = [
    { id: 'asset_conduct_verification', label: 'Conduct asset verification walkthrough', type: 'boolean' },
    { id: 'asset_flag_missing', label: 'Flag missing or relocated assets', type: 'boolean' },
    { id: 'asset_update_registry', label: 'Update asset registry with photos and remarks', type: 'boolean' },
    { id: 'asset_submit_audit_report', label: 'Submit asset audit report', type: 'boolean' },
];

// General Admin - Admin Logs
export const adminLogsDailyChecks: ChecklistItem[] = [
    { id: 'admin_log_visitor_entries', label: 'Record visitor entries and exits', type: 'boolean' },
    { id: 'admin_log_incidents', label: 'Log facility incidents or maintenance requests', type: 'boolean' },
    { id: 'admin_update_handover_notes', label: 'Update shift handover notes', type: 'boolean' },
    { id: 'admin_submit_daily_log', label: 'Submit daily admin log', type: 'boolean' },
];

export const adminLogsWeeklyChecks: ChecklistItem[] = [
    { id: 'admin_review_logbook', label: 'Review logbook completeness and accuracy', type: 'boolean' },
    { id: 'admin_verify_compliance', label: 'Verify checklist compliance across departments', type: 'boolean' },
    { id: 'admin_submit_weekly_summary', label: 'Submit weekly admin summary', type: 'boolean' },
];


// Housekeeping Checklists
export const generalHousekeepingDaily: ChecklistItem[] = [
    { id: 'gh_bin_liners', label: 'Replace waste bin liners', type: 'boolean' },
    { id: 'gh_dust_cubicles', label: 'Dust cubicles and desks', type: 'boolean' },
    { id: 'gh_wipe_windows', label: 'Wipe windows and glass partitions', type: 'boolean' },
    { id: 'gh_mop_common', label: 'Mop common areas', type: 'boolean' },
    { id: 'gh_submit_report', label: 'Submit report with photos', type: 'boolean' },
];

export const washroomCleaningDaily: ChecklistItem[] = [
    { id: 'wc_empty_bins', label: 'Empty bins and replace liners', type: 'boolean' },
    { id: 'wc_clean_toilets', label: 'Clean and disinfect toilets and urinals', type: 'boolean' },
    { id: 'wc_clean_sinks', label: 'Clean and disinfect sinks, taps, and countertops', type: 'boolean' },
    { id: 'wc_wipe_mirrors', label: 'Wipe mirrors and glass surfaces until streak-free', type: 'boolean' },
    { id: 'wc_mop_floors', label: 'Mop floors and ensure they are dry and slip-free', type: 'boolean' },
    { id: 'wc_refill_paper', label: 'Refill toilet paper and paper towel dispensers', type: 'boolean' },
    { id: 'wc_refill_soap', label: 'Refill soap and sanitizer dispensers', type: 'boolean' },
    { id: 'wc_check_lights', label: 'Check lighting and exhaust fans for proper function', type: 'boolean' },
    { id: 'wc_report_leaks', label: 'Report any plumbing leaks or broken fixtures', type: 'boolean' },
    { id: 'wc_report_electrical', label: 'Report any Electrical problems', type: 'boolean' },
];


export const coffeeMachineDaily: ChecklistItem[] = [
    { id: 'cm_stock_levels', label: 'Check stock levels of tea, coffee, and milk premix', type: 'boolean' },
    { id: 'cm_refill_stirrer', label: 'Refill sugar and stirrers', type: 'boolean' },
    { id: 'cm_verify_expiry', label: 'Verify expiry dates of all consumables', type: 'boolean' },
    { id: 'cm_log_refill_qty', label: 'Log refill quantities in the pantry register', type: 'boolean' },
    { id: 'cm_clean_tray_nozzle', label: 'Clean dispensing tray and nozzle to prevent blockages', type: 'boolean' },
    { id: 'cm_wipe_surfaces', label: 'Wipe external surfaces to remove spills and dust', type: 'boolean' },
    { id: 'cm_check_drip_tray', label: 'Check drip tray and empty if full', type: 'boolean' },
    { id: 'cm_sanitize_panel', label: 'Sanitize touch buttons and panel', type: 'boolean' },
    { id: 'cm_test_buttons', label: 'Test all buttons (tea, coffee, sugar level, etc.)', type: 'boolean' },
    { id: 'cm_verify_temp', label: 'Verify temperature and dispensing speed', type: 'boolean' },
    { id: 'cm_check_indicators', label: 'Check LED indicators and display messages', type: 'boolean' },
    { id: 'cm_reset_counter', label: 'Reset usage counter to zero (if applicable)', type: 'boolean' },
    { id: 'cm_upload_photo', label: 'Upload photo of cleaned machine', type: 'boolean' },
    { id: 'cm_record_faults', label: 'Record any faults or service alerts', type: 'boolean' },
    { id: 'cm_submit_log', label: 'Submit hygiene log with multilingual audio feedback', type: 'boolean' },
];

export const waterDispenserDaily: ChecklistItem[] = [
    { id: 'wd_check_level', label: 'Check water bottle level and refill if low', type: 'boolean' },
    { id: 'wd_log_refill', label: 'Log refill quantity and time in pantry register', type: 'boolean' },
    { id: 'wd_verify_seal', label: 'Verify bottle seal and expiry date (if applicable)', type: 'boolean' },
    { id: 'wd_clean_exterior', label: 'Clean dispenser exterior (top, sides, tap area)', type: 'boolean' },
    { id: 'wd_flush_drain', label: 'Flush drain pipe to prevent clogging', type: 'boolean' },
    { id: 'wd_wipe_tray', label: 'Wipe drip tray and empty if full', type: 'boolean' },
    { id: 'wd_sanitize_taps', label: 'Sanitize tap nozzles and push buttons', type: 'boolean' },
    { id: 'wd_test_dispensing', label: 'Test cold and hot water dispensing', type: 'boolean' },
    { id: 'wd_check_indicators', label: 'Check LED indicators and temperature status', type: 'boolean' },
    { id: 'wd_verify_filter', label: 'Verify filter status (if visible or sensor-based)', type: 'boolean' },
    { id: 'wd_confirm_power', label: 'Confirm power supply and plug connection', type: 'boolean' },
    { id: 'wd_upload_photo', label: 'Upload photo of cleaned dispenser', type: 'boolean' },
    { id: 'wd_record_faults', label: 'Record any faults or service alerts', type: 'boolean' },
    { id: 'wd_submit_log', label: 'Submit hygiene log with multilingual audio feedback', type: 'boolean' },
];

export const officeUpkeepingDaily: ChecklistItem[] = [
    { id: 'ou_empty_bins', label: 'Empty trash bins and replace liners', type: 'boolean' },
    { id: 'ou_dust_surfaces', label: 'Dust desks, chairs, shelves, and open surfaces', type: 'boolean' },
    { id: 'ou_wipe_touchpoints', label: 'Wipe down tables, workstations, and touchpoints (handles, switches)', type: 'boolean' },
    { id: 'ou_clean_floors', label: 'Vacuum carpets / mop hard floors and treat high-traffic spots', type: 'boolean' },
    { id: 'ou_clean_windowsills', label: 'Clean windowsills, glass partitions, and mirrors', type: 'boolean' },
    { id: 'ou_replenish_supplies', label: 'Replenish basic supplies (pens, notepads, staplers) in common areas', type: 'boolean' },
    { id: 'ou_check_pantry', label: 'Check pantry counters, sinks, and water dispensers for cleanliness', type: 'boolean' },
    { id: 'ou_tidy_common_areas', label: 'Straighten and tidy reception, meeting rooms, and break areas', type: 'boolean' },
    { id: 'ou_check_lighting', label: 'Check lighting and report flickers or failed lamps', type: 'boolean' },
    { id: 'ou_check_hvac', label: 'Confirm HVAC vents and visible filters are free of large dust buildup', type: 'boolean' },
    { id: 'ou_check_walkways', label: 'Remove obvious obstructions from walkways and emergency exits', type: 'boolean' },
    { id: 'ou_submit_report', label: 'Submit end-of-shift report with photo(s) and short notes', type: 'boolean' },
];

export const officeUpkeepingWeekly: ChecklistItem[] = [
    { id: 'ou_deep_clean_surfaces', label: 'Deep-clean communal surfaces and disinfectant wipe-down', type: 'boolean' },
    { id: 'ou_polish_furniture', label: 'Polish furniture and clean upholstery as needed', type: 'boolean' },
    { id: 'ou_clean_high_low', label: 'Dust and clean high/low shelves, top of cabinets, and light fixtures', type: 'boolean' },
    { id: 'ou_inspect_blinds', label: 'Inspect blinds and curtains; clean or schedule washing if required', type: 'boolean' },
    { id: 'ou_check_pantry_consumables', label: 'Check and top up pantry consumables, cross-check inventory', type: 'boolean' },
    { id: 'ou_test_emergency_lights', label: 'Test emergency lighting and replace depleted batteries', type: 'boolean' },
    { id: 'ou_inspect_ergonomic', label: 'Inspect ergonomic equipment for wear (chairs, mats)', type: 'boolean' },
    { id: 'ou_walkthrough_supervisor', label: 'Run a walkthrough with supervisor and log exceptions', type: 'boolean' },
];

export const officeUpkeepingMonthly: ChecklistItem[] = [
    { id: 'ou_inspect_furniture', label: 'Full furniture inspection and minor repairs (loose screws, casters)', type: 'boolean' },
    { id: 'ou_deep_clean_carpets', label: 'Deep-clean carpets or schedule professional cleaning', type: 'boolean' },
    { id: 'ou_service_sensors', label: 'Service and calibrate temperature/humidity sensors if applicable', type: 'boolean' },
    { id: 'ou_verify_fire_extinguishers', label: 'Verify fire extinguisher seals and visible signage in common areas', type: 'boolean' },
    { id: 'ou_audit_supplies', label: 'Audit office supplies against consumption trends and reorder list', type: 'boolean' },
    { id: 'ou_inspect_drainage', label: 'Inspect drainage near sinks and mop points for slow drains', type: 'boolean' },
    { id: 'ou_update_asset_register', label: 'Update asset register for moved or newly issued items', type: 'boolean' },
];

export const consumablesManagementChecklist: ChecklistItem[] = [
  { id: "cm_toilet_paper", label: "Check and log toilet paper stock", type: "numeric" },
  { id: "cm_paper_towels", label: "Check and log paper towel stock", type: "numeric" },
  { id: "cm_hand_soap", label: "Check and log hand soap stock", type: "numeric" },
  { id: "cm_sanitizer", label: "Check and log hand sanitizer stock", type: "numeric" },
  { id: "cm_trash_bags", label: "Check and log trash bag stock", type: "numeric" },
  { id: "cm_coffee_beans", label: "Check and log coffee bean/premix stock", type: "numeric" },
  { id: "cm_tea_bags", label: "Check and log tea bag stock", type: "numeric" },
  { id: "cm_sugar", label: "Check and log sugar/sweetener stock", type: "numeric" },
  { id: "cm_water_bottles", label: "Check and log water cooler bottle stock", type: "numeric" },
  { id: "cm_cleaning_chemicals", label: "Check and log cleaning chemical stock", type: "numeric" },
];


// Security Checklists
export const accessControlDailyChecks: ChecklistItem[] = [
  { id: 'ac_log_visitor', label: 'Log visitor check-in and checkout', type: 'boolean' },
  { id: 'ac_verify_badges', label: 'Verify visitor ID badges', type: 'boolean' },
  { id: 'ac_monitor_entry', label: 'Monitor entry and exit points', type: 'boolean' },
  { id: 'ac_submit_report', label: 'Submit access report', type: 'boolean' },
];

export const accessControlWeeklyChecks: ChecklistItem[] = [
  { id: 'ac_audit_logs', label: 'Audit access logs for anomalies', type: 'boolean' },
  { id: 'ac_test_alarms', label: 'Test door and gate alarms', type: 'boolean' },
];

export const accessControlMonthlyChecks: ChecklistItem[] = [
  { id: 'ac_review_permissions', label: 'Review and update access permissions', type: 'boolean' },
  { id: 'ac_check_hardware', label: 'Check physical condition of locks and readers', type: 'boolean' },
];

export const buildingPatrolsChecklist: ChecklistItem[] = [
  { id: 'bp_check_doors', label: 'Check all entry/exit doors are locked', type: 'boolean' },
  { id: 'bp_inspect_windows', label: 'Inspect windows and glass partitions', type: 'boolean' },
  { id: 'bp_verify_lighting', label: 'Verify lighting in corridors and stairwells', type: 'boolean' },
  { id: 'bp_check_fire_exits', label: 'Confirm fire exits are unobstructed', type: 'boolean' },
  { id: 'bp_check_server_logs', label: 'Check server room access logs', type: 'boolean' },
  { id: 'bp_log_unauthorized', label: 'Log unauthorized access attempts', type: 'boolean' },
  { id: 'bp_submit_report', label: 'Submit patrol report', type: 'boolean' },
];

export const perimeterChecksChecklist: ChecklistItem[] = [
  { id: 'pc_inspect_fence', label: 'Inspect fence integrity and fastenings', type: 'boolean' },
  { id: 'pc_verify_locks', label: 'Verify gate locks and hinges', type: 'boolean' },
  { id: 'pc_test_sensors', label: 'Test perimeter motion sensors', type: 'boolean' },
  { id: 'pc_confirm_cctv', label: 'Confirm CCTV coverage of perimeter', type: 'boolean' },
  { id: 'pc_check_signage', label: 'Check signage visibility (No Trespassing, etc.)', type: 'boolean' },
  { id: 'pc_submit_audit', label: 'Submit perimeter audit', type: 'boolean' },
];

export const parcelScreeningChecklist: ChecklistItem[] = [
  { id: 'ps_inspect_package', label: 'Inspect package exterior for damage', type: 'boolean' },
  { id: 'ps_verify_details', label: 'Verify sender and recipient details', type: 'boolean' },
  { id: 'ps_conduct_scan', label: 'Conduct X-ray scan (if available)', type: 'boolean' },
  { id: 'ps_check_prohibited', label: 'Check for prohibited items', type: 'boolean' },
  { id: 'ps_log_delivery', label: 'Log delivery time and handover', type: 'boolean' },
  { id: 'ps_submit_report', label: 'Submit parcel screening report', type: 'boolean' },
];

export const surveillanceSystemChecklist: ChecklistItem[] = [
  { id: 'ss_verify_cameras', label: 'Verify all cameras are online', type: 'boolean' },
  { id: 'ss_review_logs', label: 'Review recording logs for gaps', type: 'boolean' },
  { id: 'ss_adjust_angles', label: 'Adjust camera angles for coverage', type: 'boolean' },
  { id: 'ss_clean_lenses', label: 'Clean camera lenses', type: 'boolean' },
  { id: 'ss_test_playback', label: 'Test playback and export functionality', type: 'boolean' },
  { id: 'ss_submit_report', label: 'Submit surveillance health report', type: 'boolean' },
];

export const incidentReportingChecklist: ChecklistItem[] = [
  { id: 'ir_capture_details', label: 'Capture incident details (time, location, type, severity)', type: 'text' },
  { id: 'ir_attach_evidence', label: 'Attach photo or video evidence', type: 'boolean' },
  { id: 'ir_classify_incident', label: 'Classify incident (e.g., theft, fire)', type: 'text' },
  { id: 'ir_assign_investigator', label: 'Assign investigator or escalation path', type: 'text' },
  { id: 'ir_log_witness', label: 'Log witness statements (audio/text)', type: 'boolean' },
  { id: 'ir_submit_report', label: 'Submit incident report', type: 'boolean' },
];

export const emergencyProceduresChecklist: ChecklistItem[] = [
  { id: 'ep_schedule_drill', label: 'Schedule fire drill', type: 'boolean' },
  { id: 'ep_test_alarms', label: 'Test alarm systems', type: 'boolean' },
  { id: 'ep_verify_lighting', label: 'Verify emergency lighting', type: 'boolean' },
  { id: 'ep_confirm_routes', label: 'Confirm evacuation routes are clear', type: 'boolean' },
  { id: 'ep_conduct_assembly', label: 'Conduct assembly point verification', type: 'boolean' },
  { id: 'ep_submit_report', label: 'Submit emergency readiness report', type: 'boolean' },
];


// E&M Checklists
export const incomerMainsChecklist: ChecklistItem[] = [
  { id: 'im_assess_condition', label: 'Assess incomer condition (visual + thermal scan)', type: 'boolean' },
  { id: 'im_check_isolator', label: 'Check isolator switch operation', type: 'boolean' },
  { id: 'im_verify_neutral', label: 'Verify neutral termination health', type: 'boolean' },
  { id: 'im_confirm_earthing', label: 'Confirm body earthing tightness and corrosion-free', type: 'boolean' },
  { id: 'im_log_readings', label: 'Log voltage and current readings', type: 'text' },
  { id: 'im_submit_report', label: 'Submit incomer report', type: 'boolean' },
];

export const dgSetDailyChecklist: ChecklistItem[] = [
    { id: 'dgd_eng_hours_rpm', label: 'Log DG running hours and RPM readings', type: 'text' },
    { id: 'dgd_eng_pressure_temp', label: 'Check oil pressure, coolant temperature, and fuel pressure', type: 'text' },
    { id: 'dgd_eng_mode', label: 'Verify auto/manual mode status', type: 'boolean' },
    { id: 'dgd_eng_stop_status', label: 'Confirm engine stop status indicator', type: 'boolean' },
    { id: 'dgd_alt_readings', label: 'Check voltage, frequency, and load readings', type: 'text' },
    { id: 'dgd_bat_terminals', label: 'Inspect terminals for corrosion and tightness', type: 'boolean' },
    { id: 'dgd_bat_voltage', label: 'Verify battery voltage and charging status', type: 'text' },
    { id: 'dgd_fuel_level', label: 'Check fuel level and refill log', type: 'text' },
    { id: 'dgd_fuel_leaks', label: 'Inspect for leaks or seepage', type: 'boolean' },
    { id: 'dgd_exhaust_pipe', label: 'Confirm exhaust pipe secure and leak-free', type: 'boolean' },
    { id: 'dgd_exhaust_filter', label: 'Check air filter cleanliness', type: 'boolean' },
    { id: 'dgd_cool_fan', label: 'Verify radiator fan operation', type: 'boolean' },
    { id: 'dgd_cool_level', label: 'Check coolant level and overflow tank', type: 'boolean' },
    { id: 'dgd_panel_indicators', label: 'Confirm indicator lights and alarms are normal', type: 'boolean' },
    { id: 'dgd_panel_breaker', label: 'Check breaker status and earthing', type: 'boolean' },
    { id: 'dgd_acoustic_insulation', label: 'Inspect for noise insulation integrity', type: 'boolean' },
    { id: 'dgd_acoustic_locks', label: 'Check door locks and ventilation louvers', type: 'boolean' },
    { id: 'dgd_general_clean', label: 'Clean DG area and remove debris', type: 'boolean' },
    { id: 'dgd_general_submit', label: 'Submit DG daily report with photos and comments', type: 'boolean' },
];

export const dgSetWeeklyChecklist: ChecklistItem[] = [
    { id: 'dgw_fuel_vent', label: 'Ensure vent is open for breathing', type: 'boolean' },
    { id: 'dgw_fuel_corrosion', label: 'Check for corrosion on tank surface', type: 'boolean' },
    { id: 'dgw_fuel_bund', label: 'Inspect bund wall and drain valve', type: 'boolean' },
    { id: 'dgw_lube_grease', label: 'Apply grease to moving parts', type: 'boolean' },
    { id: 'dgw_lube_oil', label: 'Check engine oil level and top-up', type: 'boolean' },
    { id: 'dgw_exhaust_silencer', label: 'Inspect silencer and vibration mounts', type: 'boolean' },
    { id: 'dgw_cool_flush', label: 'Flush radiator if needed', type: 'boolean' },
    { id: 'dgw_general_signage', label: 'Verify signage and safety labels', type: 'boolean' },
    { id: 'dgw_general_submit', label: 'Submit DG weekly audit', type: 'boolean' },
];

export const dgSetMonthlyChecklist: ChecklistItem[] = [
    { id: 'dgm_eng_hours', label: 'Log cumulative running hours', type: 'text' },
    { id: 'dgm_eng_pm', label: 'Perform preventive maintenance (PM)', type: 'boolean' },
    { id: 'dgm_eng_oil_filters', label: 'Replace engine oil and filters', type: 'boolean' },
    { id: 'dgm_alt_insulation', label: 'Check insulation resistance', type: 'text' },
    { id: 'dgm_alt_avr', label: 'Inspect AVR and excitation system', type: 'boolean' },
    { id: 'dgm_bat_load_test', label: 'Perform load test', type: 'boolean' },
    { id: 'dgm_bat_electrolyte', label: 'Replace electrolyte (if applicable)', type: 'boolean' },
    { id: 'dgm_fuel_filters', label: 'Clean fuel filters and strainers', type: 'boolean' },
    { id: 'dgm_fuel_lines', label: 'Inspect fuel lines and clamps', type: 'boolean' },
    { id: 'dgm_cool_coolant', label: 'Replace coolant (if due)', type: 'boolean' },
    { id: 'dgm_cool_thermostat', label: 'Check thermostat operation', type: 'boolean' },
    { id: 'dgm_panel_alarms', label: 'Test alarms and auto-start logic', type: 'boolean' },
    { id: 'dgm_panel_logs', label: 'Review event logs and faults', type: 'boolean' },
    { id: 'dgm_acoustic_foam', label: 'Inspect soundproofing foam', type: 'boolean' },
    { id: 'dgm_acoustic_rust', label: 'Check for rust or water ingress', type: 'boolean' },
    { id: 'dgm_general_submit', label: 'Submit DG monthly health report', type: 'boolean' },
];


export const pumpsChecklist: ChecklistItem[] = [
  { id: 'p_log_diesel_level', label: 'Log Diesel Pump running hours', type: 'text' },
  { id: 'p_assess_seal', label: 'Assess pump seal for leakage', type: 'boolean' },
  { id: 'p_check_motor_alignment', label: 'Check motor and pump alignment', type: 'boolean' },
  { id: 'p_verify_panel_status', label: 'Verify starter panel status', type: 'boolean' },
  { id: 'p_submit_report', label: 'Submit pump report', type: 'boolean' },
];

export const transformerChecklist: ChecklistItem[] = [
  { id: 'tr_check_oil', label: 'Check oil level and temperature', type: 'text' },
  { id: 'tr_inspect_bushings', label: 'Inspect bushings for cracks or discharge', type: 'boolean' },
  { id: 'tr_verify_breather', label: 'Verify breather silica gel condition', type: 'boolean' },
  { id: 'tr_confirm_fans', label: 'Confirm cooling fan operation', type: 'boolean' },
  { id: 'tr_submit_report', label: 'Submit transformer health report', type: 'boolean' },
];

export const mccPanelsChecklist: ChecklistItem[] = [
  { id: 'mcc_check_door', label: 'Check panel door secure and locked', type: 'boolean' },
  { id: 'mcc_verify_insulation', label: 'Verify insulation and cable dressing', type: 'boolean' },
  { id: 'mcc_confirm_breaker', label: 'Confirm breaker status and interlocks', type: 'boolean' },
  { id: 'mcc_log_load', label: 'Log load readings and harmonics', type: 'text' },
  { id: 'mcc_submit_report', label: 'Submit MCC panel report', type: 'boolean' },
];

export const distributionPanelsChecklist: ChecklistItem[] = [
  { id: 'dp_check_feeder', label: 'Check feeder CB status', type: 'boolean' },
  { id: 'dp_verify_switches', label: 'Verify outgoing switches load connected', type: 'boolean' },
  { id: 'dp_inspect_panel', label: 'Inspect panel for dust and pests', type: 'boolean' },
  { id: 'dp_confirm_signage', label: 'Confirm signage and labeling', type: 'boolean' },
  { id: 'dp_submit_report', label: 'Submit distribution panel report', type: 'boolean' },
];

export const lightingPanelsChecklist: ChecklistItem[] = [
  { id: 'lp_confirm_circuits', label: 'Confirm lighting circuits are active', type: 'boolean' },
  { id: 'lp_check_automation', label: 'Check timer or sensor automation', type: 'boolean' },
  { id: 'lp_verify_balance', label: 'Verify load balance across phases', type: 'boolean' },
  { id: 'lp_submit_report', label: 'Submit lighting panel report', type: 'boolean' },
];

export const upsChecklist: ChecklistItem[] = [
  { id: 'ups_check_breaker', label: 'Check LV breaker healthy status', type: 'boolean' },
  { id: 'ups_verify_voltage', label: 'Verify UPS output voltage normal', type: 'boolean' },
  { id: 'ups_confirm_bypass', label: 'Confirm bypass mode status', type: 'boolean' },
  { id: 'ups_log_alarms', label: 'Log alarms and events', type: 'text' },
  { id: 'ups_submit_report', label: 'Submit UPS report', type: 'boolean' },
];

export const batteriesChecklist: ChecklistItem[] = [
  { id: 'bat_check_terminals', label: 'Check terminal tightness and corrosion', type: 'boolean' },
  { id: 'bat_verify_electrolyte', label: 'Verify electrolyte level (if applicable)', type: 'boolean' },
  { id: 'bat_log_voltage', label: 'Log battery voltage and temperature', type: 'text' },
  { id: 'bat_confirm_duration_test', label: 'Confirm backup duration test', type: 'boolean' },
  { id: 'bat_submit_report', label: 'Submit battery health report', type: 'boolean' },
];

export const yardFacadeLightingChecklist: ChecklistItem[] = [
  { id: 'yfl_confirm_functional', label: 'Confirm all lights are functional', type: 'boolean' },
  { id: 'yfl_check_automation', label: 'Check timer/sensor automation', type: 'boolean' },
  { id: 'yfl_inspect_fixtures', label: 'Inspect fixtures for damage or water ingress', type: 'boolean' },
  { id: 'yfl_submit_audit', label: 'Submit lighting audit', type: 'boolean' },
];

export const emergencyLightingChecklist: ChecklistItem[] = [
  { id: 'el_test_on_failure', label: 'Test emergency lights on power failure', type: 'boolean' },
  { id: 'el_verify_duration', label: 'Verify battery backup duration', type: 'boolean' },
  { id: 'el_check_signage', label: 'Check signage illumination', type: 'boolean' },
  { id: 'el_submit_report', label: 'Submit emergency lighting report', type: 'boolean' },
];

// HVAC Checklists
export const chillerChecklist: ChecklistItem[] = [
  { id: 'chiller_hours', label: 'Log compressor running hours', type: 'text' },
  { id: 'chiller_pressure', label: 'Check refrigerant pressure levels', type: 'text' },
  { id: 'chiller_coil_clean', label: 'Verify condenser coil cleanliness', type: 'boolean' },
  { id: 'chiller_oil_level', label: 'Inspect oil level and temperature', type: 'text' },
  { id: 'chiller_water_temp', label: 'Confirm chilled water inlet/outlet temp', type: 'text' },
  { id: 'chiller_vibration', label: 'Check vibration and noise levels', type: 'boolean' },
  { id: 'chiller_report', label: 'Submit chiller report', type: 'boolean' },
];

export const coolingTowerChecklist: ChecklistItem[] = [
  { id: 'ct_motor_amps', label: 'Log motor amps and fan status', type: 'text' },
  { id: 'ct_fill_drift', label: 'Check fill and drift condition', type: 'boolean' },
  { id: 'ct_water_dist', label: 'Verify water distribution uniformity', type: 'boolean' },
  { id: 'ct_basin_debris', label: 'Inspect basin for algae or debris', type: 'boolean' },
  { id: 'ct_bleed_off', label: 'Confirm bleed-off valve operation', type: 'boolean' },
  { id: 'ct_report', label: 'Submit cooling tower report', type: 'boolean' },
];

export const condenserChecklist: ChecklistItem[] = [
  { id: 'cond_coil_clean', label: 'Inspect coil cleanliness', type: 'boolean' },
  { id: 'cond_fan_motor', label: 'Check fan motor operation (Noise, vibration, RPM)', type: 'text' },
  { id: 'cond_drain_clear', label: 'Verify drain line clearance', type: 'boolean' },
  { id: 'cond_report', label: 'Submit condenser report', type: 'boolean' },
];

export const ahuChecklist: ChecklistItem[] = [
  { id: 'ahu_filter_inspect', label: 'Inspect air filters (Replace if clogged)', type: 'boolean' },
  { id: 'ahu_coil_clean', label: 'Check coil fin cleanliness', type: 'boolean' },
  { id: 'ahu_damper_op', label: 'Verify damper operation', type: 'boolean' },
  { id: 'ahu_belt_tension', label: 'Confirm belt tension and alignment', type: 'boolean' },
  { id: 'ahu_air_temp', label: 'Log supply and return air temp (Delta T)', type: 'text' },
  { id: 'ahu_report', label: 'Submit AHU report', type: 'boolean' },
];

export const fcuChecklist: ChecklistItem[] = [
  { id: 'fcu_drain_pan', label: 'Check drain pan and line for blockage', type: 'boolean' },
  { id: 'fcu_fan_motor', label: 'Inspect fan motor and noise', type: 'boolean' },
  { id: 'fcu_thermostat', label: 'Verify thermostat response', type: 'boolean' },
  { id: 'fcu_room_temp', label: 'Log room air temperature', type: 'text' },
  { id: 'fcu_report', label: 'Submit FCU report', type: 'boolean' },
];

export const roomTemperatureChecklist: ChecklistItem[] = [
  { id: 'rt_log_temp', label: 'Log room temperature (sensor/manual)', type: 'text' },
  { id: 'rt_diffuser_flow', label: 'Verify diffuser airflow', type: 'boolean' },
  { id: 'rt_humidity', label: 'Confirm humidity levels (if applicable)', type: 'text' },
  { id: 'rt_report', label: 'Submit room climate report', type: 'boolean' },
];

export const ventilationFansChecklist: ChecklistItem[] = [
  { id: 'vf_fan_blades', label: 'Inspect fan blades and motor (Clean/lubricate)', type: 'boolean' },
  { id: 'vf_duct_insulation', label: 'Check duct insulation integrity', type: 'boolean' },
  { id: 'vf_airflow', label: 'Verify airflow across zones (Anemometer)', type: 'text' },
  { id: 'vf_report', label: 'Submit ventilation report', type: 'boolean' },
];

export const airQualitySensorsChecklist: ChecklistItem[] = [
  { id: 'aqs_test_iaq', label: 'Test indoor air quality (IAQ) sensor (CO₂, PM2.5, VOCs)', type: 'text' },
  { id: 'aqs_verify_cal', label: 'Verify sensor calibration', type: 'boolean' },
  { id: 'aqs_check_sensors', label: 'Check humidity and temperature sensors', type: 'boolean' },
  { id: 'aqs_report', label: 'Submit IAQ report', type: 'boolean' },
];

// Utilities Checklists
export const parkingLotDailyChecklist: ChecklistItem[] = [
  { id: 'pl_lines_visible', label: 'Parking lines clearly visible and not faded', type: 'boolean' },
  { id: 'pl_gates_operational', label: 'Entry/exit gates operational', type: 'boolean' },
  { id: 'pl_no_spills', label: 'No oil spills or debris in parking zones', type: 'boolean' },
  { id: 'pl_signage_intact', label: 'Signage (speed limit, direction) intact', type: 'boolean' },
  { id: 'pl_lighting_functional', label: 'Lighting functional during night hours', type: 'boolean' },
  { id: 'pl_submit_report', label: 'Submit parking lot report', type: 'boolean' },
];

export const parkingLotWeeklyChecklist: ChecklistItem[] = [
  { id: 'pl_bollards_check', label: 'Check bollards and barriers for damage', type: 'boolean' },
  { id: 'pl_cctv_coverage', label: 'Verify CCTV coverage of parking area', type: 'boolean' },
  { id: 'pl_fire_extinguishers', label: 'Inspect fire extinguishers in parking zones', type: 'boolean' },
  { id: 'pl_emergency_exits', label: 'Confirm emergency exits are accessible', type: 'boolean' },
  { id: 'pl_submit_audit', label: 'Submit weekly audit', type: 'boolean' },
];

export const gardenDailyChecklist: ChecklistItem[] = [
  { id: 'gd_water_plants', label: 'Water plants and lawn (manual or sprinkler)', type: 'boolean' },
  { id: 'gd_remove_litter', label: 'Remove dry leaves and litter', type: 'boolean' },
  { id: 'gd_check_plant_health', label: 'Check plant health and report pest signs', type: 'boolean' },
  { id: 'gd_clean_paths', label: 'Clean walking paths and benches', type: 'boolean' },
  { id: 'gd_submit_report', label: 'Submit garden upkeep report', type: 'boolean' },
];

export const gardenWeeklyChecklist: ChecklistItem[] = [
  { id: 'gd_trim_hedges', label: 'Trim hedges and prune trees', type: 'boolean' },
  { id: 'gd_inspect_irrigation', label: 'Inspect irrigation system (sprinklers, drip lines)', type: 'boolean' },
  { id: 'gd_replace_plants', label: 'Replace dead plants or flowers', type: 'boolean' },
  { id: 'gd_check_lighting', label: 'Check lighting around garden paths', type: 'boolean' },
  { id: 'gd_submit_audit', label: 'Submit landscaping audit', type: 'boolean' },
];

export const waterSupplyDailyChecklist: ChecklistItem[] = [
  { id: 'ws_check_tank_level', label: 'Check tank water level', type: 'boolean' },
  { id: 'ws_verify_pump_op', label: 'Verify pump operation', type: 'boolean' },
  { id: 'ws_inspect_float_valve', label: 'Inspect float valve and overflow', type: 'boolean' },
  { id: 'ws_submit_report', label: 'Submit water supply report', type: 'boolean' },
];

export const drainageWeeklyChecklist: ChecklistItem[] = [
  { id: 'dr_inspect_manholes', label: 'Inspect manholes and grates for blockage', type: 'boolean' },
  { id: 'dr_check_stormwater_flow', label: 'Check stormwater flow during rain', type: 'boolean' },
  { id: 'dr_verify_sump_pump', label: 'Verify sump pump operation', type: 'boolean' },
  { id: 'dr_submit_report', label: 'Submit drainage health report', type: 'boolean' },
];

export const meterMonitoringMonthlyChecklist: ChecklistItem[] = [
  { id: 'mm_log_electricity', label: 'Log electricity meter readings', type: 'text' },
  { id: 'mm_log_water', label: 'Log water meter readings', type: 'text' },
  { id: 'mm_log_gas', label: 'Log gas meter readings (if applicable)', type: 'text' },
  { id: 'mm_compare_readings', label: 'Compare with previous month for anomalies', type: 'boolean' },
  { id: 'mm_submit_report', label: 'Submit utility consumption report', type: 'boolean' },
];
