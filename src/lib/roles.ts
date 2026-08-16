export type UserRole = 
  | "admin"
  | "fire-safety-manager"
  | "ehs-manager"
  | "technician"
  | "auditor"
  | "executive";

export type Permission = 
  | "full-access"
  | "view:dashboard"
  | "view:executive-dashboard"
  | "view:site-dashboard"
  | "view:compliance"
  | "view:assets"
  | "edit:assets"
  | "delete:assets"
  | "create:qr"
  | "scan:qr"
  | "create:inspection"
  | "approve:inspection"
  | "create:maintenance"
  | "approve:maintenance"
  | "create:hydro-test"
  | "view:certificates"
  | "generate:certificates"
  | "view:audit-logs"
  | "manage:sites"
  | "manage:users"
  | "view:facility-submissions"
  | "submit:facility-checklist"
  | "review:facility-checklist"
  | "approve:facility-checklist"
  | "export:reports";

export interface RoleConfig {
  name: string;
  badge: string;
  title: string;
  department: string;
  accessLevel: "Super Administrator" | "Managerial Oversight" | "Field Operations" | "Independent Audit" | "Executive C-Suite";
  description: string;
  avatar: string;
  fallback: string;
  defaultSite: string;
  permissions: Permission[];
}

export const USER_ROLES: Record<UserRole, RoleConfig> = {
  "admin": {
    name: "Vikram Sharma",
    badge: "System Admin",
    title: "Chief System Administrator & Operations Overseer",
    department: "Enterprise Operations & Central Administration",
    accessLevel: "Super Administrator",
    description: "Enterprise-wide governance, reviewer & approver for all facility submissions, user management, site configurations, and audit review.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    fallback: "VS",
    defaultSite: "BLR-CAMPUS",
    permissions: ["full-access"]
  },
  "fire-safety-manager": {
    name: "Col. Rajesh Verma",
    badge: "Fire Safety Mgr",
    title: "Head of Fire Protection & Emergency Response",
    department: "Fire Life Safety (FLS) Department",
    accessLevel: "Managerial Oversight",
    description: "Supervises fire protection assets, validates technician field submissions, approves fire inspections, maintenance, and issues compliance certificates.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    fallback: "RV",
    defaultSite: "BLR-CAMPUS",
    permissions: [
      "view:dashboard",
      "view:site-dashboard",
      "view:compliance",
      "view:assets",
      "edit:assets",
      "create:qr",
      "scan:qr",
      "approve:inspection",
      "create:maintenance",
      "approve:maintenance",
      "create:hydro-test",
      "view:certificates",
      "generate:certificates",
      "view:audit-logs",
      "manage:sites",
      "view:facility-submissions",
      "review:facility-checklist",
      "approve:facility-checklist",
      "export:reports"
    ]
  },
  "ehs-manager": {
    name: "Ananya Iyer",
    badge: "EHS Mgr",
    title: "Director of Environmental Health & Safety",
    department: "EHS & Sustainability Council",
    accessLevel: "Managerial Oversight",
    description: "Oversees cross-facility health, safety, E&M, HVAC, and housekeeping audits, risk scores, and reviews operational checklist submissions.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    fallback: "AI",
    defaultSite: "BLR-CAMPUS",
    permissions: [
      "view:dashboard",
      "view:executive-dashboard",
      "view:site-dashboard",
      "view:compliance",
      "view:assets",
      "view:certificates",
      "view:audit-logs",
      "view:facility-submissions",
      "review:facility-checklist",
      "approve:facility-checklist",
      "export:reports"
    ]
  },
  "technician": {
    name: "Kenji Tanaka",
    badge: "Field Technician",
    title: "Senior Facility Operations & Inspection Technician",
    department: "Field Engineering & Maintenance",
    accessLevel: "Field Operations",
    description: "Executes on-site 11-point inspections, fills & submits facility checklists (E&M, HVAC, housekeeping, security, fire), captures photo/audio evidence and digital signatures.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    fallback: "KT",
    defaultSite: "BLR-CAMPUS",
    permissions: [
      "view:dashboard",
      "view:assets",
      "scan:qr",
      "create:inspection",
      "create:maintenance",
      "create:hydro-test",
      "view:certificates",
      "submit:facility-checklist",
      "view:facility-submissions"
    ]
  },
  "auditor": {
    name: "Dr. Arvind Menon",
    badge: "Independent Auditor",
    title: "Third-Party Regulatory & BIS Quality Auditor",
    department: "Independent Compliance & Quality Assurance",
    accessLevel: "Independent Audit",
    description: "Read-only inspection and verification of submitted checklists, digital signatures, tamper-evident audit logs, BIS IS 2190 standards, and certificates.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
    fallback: "AM",
    defaultSite: "BLR-CAMPUS",
    permissions: [
      "view:dashboard",
      "view:compliance",
      "view:assets",
      "view:certificates",
      "view:audit-logs",
      "view:facility-submissions",
      "export:reports"
    ]
  },
  "executive": {
    name: "Siddharth Malhotra",
    badge: "Executive (CRO)",
    title: "Chief Risk Officer & Vice President of Operations",
    department: "Executive Leadership & Risk Governance",
    accessLevel: "Executive C-Suite",
    description: "High-level strategic visibility into multi-site compliance percentages, risk heatmaps, operational completion rates, and ESG safety indicators.",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
    fallback: "SM",
    defaultSite: "ALL",
    permissions: [
      "view:dashboard",
      "view:executive-dashboard",
      "view:compliance",
      "view:facility-submissions",
      "export:reports"
    ]
  }
};

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar: string;
  fallback: string;
  title: string;
  department: string;
}

export const USERS: User[] = (Object.keys(USER_ROLES) as UserRole[]).map((roleKey, idx) => ({
  id: `user-${idx + 1}`,
  name: USER_ROLES[roleKey].name,
  role: roleKey,
  avatar: USER_ROLES[roleKey].avatar,
  fallback: USER_ROLES[roleKey].fallback,
  title: USER_ROLES[roleKey].title,
  department: USER_ROLES[roleKey].department
}));

export function hasPermission(role: UserRole, permission: Permission): boolean {
  const roleConfig = USER_ROLES[role];
  if (!roleConfig) return false;
  if (roleConfig.permissions.includes("full-access")) return true;
  return roleConfig.permissions.includes(permission);
}

export function isApproverRole(role: UserRole): boolean {
  return role === "admin" || role === "fire-safety-manager" || role === "ehs-manager";
}

export function isFieldOperator(role: UserRole): boolean {
  return role === "technician";
}

export function isAuditorOrExecutive(role: UserRole): boolean {
  return role === "auditor" || role === "executive";
}
