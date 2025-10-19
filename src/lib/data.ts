import type { Asset, Inspection, Alert, ChecklistItem } from '@/lib/types';

export const assets: Asset[] = [
  { id: '1', type: 'hydrant', code: 'HYD-001', location: 'Gate A', status: 'active' },
  { id: '2', type: 'pump', code: 'PMP-001', location: 'Pump House 1', status: 'active' },
  { id: '3', type: 'sprinkler', code: 'SPK-L1-01', location: 'Level 1, Zone A', status: 'maintenance' },
  { id: '4', type: 'hose_reel', code: 'HREEL-005', location: 'Basement 1', status: 'active' },
];

export const inspections: Inspection[] = [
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
  { id: "valve_op", label: "Valve opens smoothly", type: "boolean" },
  { id: "pressure", label: "Pressure gauge > 7 bar", type: "boolean" },
  { id: "hose_coupling", label: "Hose coupling intact", type: "boolean" },
  { id: "signage", label: "Signage visible", type: "boolean" },
  { id: "area_clear", label: "Area clear", type: "boolean" },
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

// Housekeeping Checklists
export const generalHousekeepingDaily: ChecklistItem[] = [
    { id: 'gh_bin_liners', label: 'Replace waste bin liners', type: 'boolean' },
    { id: 'gh_dust_cubicles', label: 'Dust cubicles and desks', type: 'boolean' },
    { id: 'gh_wipe_windows', label: 'Wipe windows and glass partitions', type: 'boolean' },
    { id: 'gh_mop_common', label: 'Mop common areas', type: 'boolean' },
    { id: 'gh_submit_report', label: 'Submit report with photos', type: 'boolean' },
];

export const washroomCleaningDaily: ChecklistItem[] = [
    { id: 'wc_wipe_fixtures', label: 'Wipe fixtures and mirrors', type: 'boolean' },
    { id: 'wc_supply_toiletries', label: 'Supply toiletries (soap, tissue, sanitizer)', type: 'boolean' },
    { id: 'wc_deodorize', label: 'Deodorize urinals and toilet', type: 'boolean' },
    { id: 'wc_dry_mop', label: 'Dry mop all areas', type: 'boolean' },
    { id: 'wc_log_refills', label: 'Log refill quantities', type: 'text' },
];

export const coffeeMachineDaily: ChecklistItem[] = [
    { id: 'cm_refill', label: 'Refill coffee, sugar, milk', type: 'boolean' },
    { id: 'cm_clean_tray', label: 'Clean dispensing tray and nozzle', type: 'boolean' },
    { id: 'cm_check_temp', label: 'Check temperature and hygiene', type: 'boolean' },
    { id: 'cm_submit_log', label: 'Submit hygiene log', type: 'boolean' },
];

export const waterDispenserWeekly: ChecklistItem[] = [
    { id: 'wd_clean_exterior', label: 'Clean dispenser exterior', type: 'boolean' },
    { id: 'wd_flush_drain', label: 'Flush drain waste pipe', type: 'boolean' },
    { id: 'wd_check_filter', label: 'Check filter status', type: 'boolean' },
    { id: 'wd_refill_bottle', label: 'Refill water bottle', type: 'boolean' },
    { id: 'wd_submit_report', label: 'Submit report', type: 'boolean' },
];

export const officeUpkeepingMonthly: ChecklistItem[] = [
    { id: 'ou_dust_shelves', label: 'Dust shelves and cabinets', type: 'boolean' },
    { id: 'ou_activate_fresheners', label: 'Activate air fresheners', type: 'boolean' },
    { id: 'ou_clean_curtains', label: 'Clean curtains/blinds', type: 'boolean' },
    { id: 'ou_polish_furniture', label: 'Polish furniture', type: 'boolean' },
    { id: 'ou_submit_report', label: 'Submit report', type: 'boolean' },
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
