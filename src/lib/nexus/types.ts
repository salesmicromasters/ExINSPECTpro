/**
 * NexusFM AI — Unified Conceptual Domain Types (DEC-001, DEC-002, DEC-003)
 * Industry-neutral contracts aligned with db/migrations/0001_initial_nexusfm.sql.
 */

export type AIAuthorityLevel = "L0" | "L1" | "L2" | "L3" | "L4" | "L5";

export type RiskClass = "low" | "medium" | "high" | "critical" | "safety_critical";

export type Criticality = "critical" | "high" | "medium" | "low";

export type AssetStatus =
  | "planned"
  | "active"
  | "needs_inspection"
  | "under_maintenance"
  | "out_of_service"
  | "condemned"
  | "decommissioned";

export type AssetDomain =
  | "fire_life_safety"
  | "hvac"
  | "electrical"
  | "mechanical"
  | "plumbing"
  | "vertical_transport"
  | "bms_iot"
  | "energy_storage"
  | "ev_charging"
  | "soft_fm_equipment"
  | "security"
  | "outdoor_infrastructure"
  | "specialist";

export type AssetRelationshipType =
  | "feeds_power"
  | "supplies_water"
  | "cools"
  | "serves_space"
  | "monitors"
  | "backs_up"
  | "depends_on"
  | "part_of";

export type AttributeFieldType = "string" | "number" | "boolean" | "date" | "enum";

export interface AssetAttributeFieldDef {
  key: string;
  label: string;
  type: AttributeFieldType;
  required?: boolean;
  options?: string[];
  unit?: string;
}

export interface AssetTypeDefinition {
  id: string;
  code: string;
  name: string;
  domain: AssetDomain;
  version: number;
  isCore: boolean;
  defaultPmIntervalDays?: number | null;
  defaultCriticality: Criticality;
  safetyCritical: boolean;
  attributeSchema: {
    fields: AssetAttributeFieldDef[];
  };
  isActive: boolean;
}

export interface GenericAsset {
  id: string;
  enterpriseId: string;
  assetTypeId: string;
  assetTypeCode: string;
  systemId?: string | null;
  parentAssetId?: string | null;
  siteId: string;
  buildingId?: string | null;
  floorId?: string | null;
  spaceId?: string | null;
  uniqueAssetCode: string;
  assetTag: string;
  serialNumber?: string | null;
  name: string;
  manufacturer?: string | null;
  modelNumber?: string | null;
  isOutdoor: boolean;
  status: AssetStatus;
  criticality: Criticality;
  healthScore: number;
  attributes: Record<string, unknown>;
}

export type WorkOrderStatus =
  | "requested"
  | "triaged"
  | "assigned"
  | "scheduled"
  | "in_progress"
  | "awaiting_parts"
  | "completed"
  | "verified"
  | "approved"
  | "closed"
  | "cancelled";

export type WorkOrderOrigin =
  | "human"
  | "pm_scheduler"
  | "telemetry_rule"
  | "ai_l3_auto"
  | "ai_approved";

export type EvidenceStatus =
  | "Verified"
  | "Assumed"
  | "Proposed"
  | "Requires Validation";
