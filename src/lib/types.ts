export type { UserRole } from './roles';

export type ExtinguisherType = 
  | 'abc_powder' 
  | 'co2' 
  | 'water' 
  | 'foam' 
  | 'clean_agent' 
  | 'wet_chemical';

export type ExtinguisherCapacity = 
  | '1kg' 
  | '2kg' 
  | '4kg' 
  | '6kg' 
  | '9kg' 
  | '2L' 
  | '6L' 
  | '9L' 
  | '4.5kg' 
  | '22.5kg' 
  | '50L';

export type AssetStatus = 
  | 'active' 
  | 'inactive' 
  | 'needs_inspection' 
  | 'under_maintenance' 
  | 'condemned';

export interface AssetLifecycleEvent {
  id: string;
  timestamp: string;
  type: 'commissioned' | 'inspected' | 'maintenance' | 'hydro_tested' | 'relocated' | 'recharged' | 'decommissioned';
  title: string;
  description: string;
  performedBy: string;
  performedByRole: string;
  referenceId?: string;
}

export interface AssetPhoto {
  id: string;
  url: string;
  category: 'before_service' | 'after_service' | 'defect' | 'general' | 'nameplate' | 'gauge';
  caption: string;
  uploadedAt: string;
  uploadedBy: string;
}

export interface AssetLocation {
  country: string;
  countryCode?: string;
  stateOrProvince?: string;
  countyOrDistrict?: string;
  jurisdictionId?: string;
  ahjCode?: string;
  city: string;
  facility: string;
  siteId: string;
  siteName: string;
  building: string;
  floor: string;
  zone: string;
  room?: string;
  gpsCoordinates?: {
    latitude: number;
    longitude: number;
  };
  mapPosition?: {
    x: number;
    y: number;
  };
}

export interface Asset {
  id: string;
  uniqueAssetId: string;
  assetTag: string;
  serialNumber: string;
  name: string;
  type: ExtinguisherType | string;
  capacity: ExtinguisherCapacity | string;
  manufacturer: string;
  modelNumber: string;
  dateOfManufacture: string;
  installationDate: string;
  expiryDate: string;
  replacementDate: string;
  status: AssetStatus;
  location: AssetLocation;
  qrCodeData: string;
  pressureRating?: string;
  testPressure?: string;
  lastInspectedAt?: string;
  nextInspectionDue?: string;
  lastMaintenanceAt?: string;
  nextMaintenanceDue?: string;
  lastHydroTestAt?: string;
  nextHydroTestDue?: string;
  lifecycle: AssetLifecycleEvent[];
  photos: AssetPhoto[];
  mapPosition?: {
    x: number;
    y: number;
  };
}

export interface InspectionChecklist {
  assetPresence: boolean;
  accessibility: boolean;
  pressureGauge: boolean;
  pressureValue?: number;
  safetyPin: boolean;
  tamperSeal: boolean;
  physicalDamage: boolean; // false = no damage (pass), true = damaged (fail)
  corrosion: boolean; // false = no corrosion (pass), true = corroded (fail)
  hoseInspection: boolean;
  labelInspection: boolean;
  mountingCondition: boolean;
  observationNotes: string;
  observationLanguage?: string;
}

export type InspectionStatus = 
  | 'draft' 
  | 'submitted' 
  | 'approved' 
  | 'rejected' 
  | 'rectification_requested';

export type InspectionResult = 'pass' | 'fail' | 'needs_attention';

export interface Inspection {
  id: string;
  inspectionNumber: string;
  assetId: string;
  assetCode?: string;
  assetTag: string;
  assetName: string;
  site: string;
  building: string;
  floor: string;
  zone: string;
  checklist: InspectionChecklist;
  status: InspectionStatus;
  result: InspectionResult;
  performedBy: string;
  technicianName: string;
  technicianSignature?: string;
  technicianSignedAt?: string;
  supervisorName?: string;
  supervisorSignature?: string;
  supervisorSignedAt?: string;
  managerName?: string;
  managerSignature?: string;
  managerSignedAt?: string;
  managerNotes?: string;
  photos: AssetPhoto[];
  createdAt: string;
  completedAt: string;
  submittedAt?: string;
  approvedAt?: string;
  certificateGenerated?: boolean;
}

export type MaintenanceStage = 
  | 'requested' 
  | 'assigned' 
  | 'in_progress' 
  | 'completed' 
  | 'approved' 
  | 'closed';

export interface MaintenanceRecord {
  id: string;
  workOrderNumber: string;
  assetId: string;
  assetTag: string;
  assetName: string;
  site: string;
  serviceType: 'annual_maintenance' | 'recharge' | 'valve_replacement' | 'hose_replacement' | 'emergency_repair';
  workflowStage: MaintenanceStage;
  vendorName: string;
  vendorContact: string;
  technicianAssigned: string;
  serviceCost: number;
  requestedDate: string;
  scheduledDate: string;
  completionDate?: string;
  nextServiceDueDate: string;
  findings: string;
  actionsTaken: string;
  partsReplaced: string[];
  beforePhotos: AssetPhoto[];
  afterPhotos: AssetPhoto[];
  technicianSignature?: string;
  managerApprovalSignature?: string;
  approvalNotes?: string;
  closedAt?: string;
}

export interface HydroTestRecord {
  id: string;
  testId: string;
  assetId: string;
  assetTag: string;
  site: string;
  scheduledDate: string;
  testDate: string;
  testPressureBar: number;
  holdingDurationMinutes: number;
  result: 'pass' | 'fail' | 'permanent_expansion';
  cylinderCondition: 'excellent' | 'minor_pitting' | 'rejected';
  testedByVendor: string;
  certifiedInspector: string;
  certificateNumber: string;
  nextHydroDue: string;
  notes: string;
  inspectorSignature?: string;
}

export interface CertificateRecord {
  id: string;
  certificateNumber: string;
  type: 'monthly_inspection' | 'annual_maintenance' | 'hydro_test';
  assetId: string;
  assetTag: string;
  assetName: string;
  site: string;
  building: string;
  issueDate: string;
  expiryDate: string;
  referenceRecordId: string;
  qrVerificationUrl: string;
  issuedBy: string;
  approvedBy: string;
  companyName: string;
  complianceStandard: string;
  technicianSignature?: string;
  managerSignature?: string;
}

export interface Alert {
  id: string;
  title: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  assetCode: string;
  status: 'open' | 'in-progress' | 'closed';
  message?: string;
  type?: 'maintenance_due' | 'hydro_due' | 'inspection_due' | 'certificate_expiry' | 'critical_finding' | 'approval_required';
  link?: string;
  timestamp?: string;
  read?: boolean;
}

export interface ChecklistItem {
  id: string;
  label: string;
  type: 'boolean' | 'numeric' | 'text';
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  userName: string;
  userRole: string;
  action: string;
  entityType: 'asset' | 'inspection' | 'maintenance' | 'hydro_test' | 'certificate' | 'settings' | 'user';
  entityId: string;
  details: string;
  ipAddress?: string;
}

export interface SiteLocation {
  id: string;
  name: string;
  code: string;
  country: string;
  countryCode: string;
  stateOrProvince: string;
  countyOrDistrict: string;
  city: string;
  state: string; // for backward compatibility
  jurisdictionId: string;
  ahjName: string;
  ahjCode: string;
  primaryStandard: string;
  buildings: string[];
}

export type FacilityModuleType = 
  | 'eandm' 
  | 'utilities' 
  | 'hvac' 
  | 'security' 
  | 'housekeeping' 
  | 'admin' 
  | 'fire';

export type SubmissionStatus = 
  | 'pending_review' 
  | 'approved' 
  | 'flagged_defect' 
  | 'rejected';

export interface ChecklistItemResponse {
  id: string;
  label: string;
  checked: boolean;
  value?: string | number;
  notes?: string;
  photoUrl?: string | null;
  audioFeedback?: { url: string; native: string; english: string } | null;
}

export interface FacilityChecklistSubmission {
  id: string;
  submissionNumber: string;
  module: FacilityModuleType;
  moduleName: string;
  subModuleId: string;
  subModuleName: string;
  frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'annual';
  siteId: string;
  siteName: string;
  building: string;
  locationArea?: string;
  submittedBy: string;
  submittedByRole: string;
  submittedAt: string;
  status: SubmissionStatus;
  reviewedBy?: string;
  reviewedByRole?: string;
  reviewedAt?: string;
  reviewNotes?: string;
  signature?: string;
  items: ChecklistItemResponse[];
  summary: {
    totalItems: number;
    passedItems: number;
    failedItems: number;
    hasDefects: boolean;
    defectSummary?: string;
  };
}

export interface AHJProfile {
  id: string;
  code: string;
  name: string;
  jurisdictionLevel: 'national' | 'state' | 'county' | 'municipal';
  country: string;
  countryCode: string;
  stateOrProvince: string;
  countyOrDistrict?: string;
  city?: string;
  chiefOfficer: string;
  headquarters: string;
  officialPortal: string;
  emergencyContact: string;
  primaryFireCode: string;
  codeEdition: string;
  statutoryAuditCycle: 'annual' | 'bi-annual' | 'quarterly';
  filingRequirement: string;
  penaltyClause: string;
  mandatoryRetrofits?: string[];
  sealBadgeText: string;
}

export interface ComplianceClause {
  clause: string;
  title: string;
  requirement: string;
  status: 'Compliant' | 'Attention Needed' | 'Critical';
  score: string;
  penaltyRisk: string;
  lastAuditedDate?: string;
}

export interface JurisdictionRule {
  id: string;
  name: string;
  country: string;
  countryCode: string;
  region: string;
  provinceOrState: string;
  countyOrDistrict?: string;
  flagEmoji: string;
  primaryStandardCode: string;
  primaryStandardTitle: string;
  currentEdition: string;
  lastAmendedDate: string;
  ahj: AHJProfile;
  hydroTestIntervalYears: number;
  hydroTestPressureBar: number;
  visualInspectionFrequency: string;
  annualMaintenanceRequired: boolean;
  tamperSealRequired: boolean;
  barcodingMandate: boolean;
  clauses: ComplianceClause[];
  officialGazetteReference: string;
}

export interface LiveStandardsSyncResult {
  jurisdictionId: string;
  jurisdictionName: string;
  countryCode: string;
  syncedAt: string;
  latestEdition: string;
  amendmentNumber: string;
  regulatoryBulletin: string;
  rulesAppliedCount: number;
  complianceDeltaPercent: number;
  status: 'synced' | 'up-to-date' | 'amendment-applied';
}

