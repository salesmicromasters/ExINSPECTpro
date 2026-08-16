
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
  | "manage:users";

export interface RoleConfig {
  name: string;
  badge: string;
  description: string;
  avatar: string;
  fallback: string;
  defaultSite: string;
  permissions: Permission[];
}

export const USER_ROLES: Record<UserRole, RoleConfig> = {
  "admin": {
    name: "Vikram Sharma (System Administrator)",
    badge: "Admin",
    description: "Full system administration, user management, and configuration access.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    fallback: "VS",
    defaultSite: "BLR-CAMPUS",
    permissions: ["full-access"]
  },
  "fire-safety-manager": {
    name: "Col. Rajesh Verma (Fire Safety Manager)",
    badge: "Fire Safety Mgr",
    description: "Site management, inspection & maintenance approvals, compliance sign-offs.",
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
      "manage:sites"
    ]
  },
  "ehs-manager": {
    name: "Ananya Iyer (EHS Manager)",
    badge: "EHS Mgr",
    description: "Environmental health & safety monitoring, risk scoring, BIS compliance and reporting.",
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
      "view:audit-logs"
    ]
  },
  "technician": {
    name: "Kenji Tanaka (Lead Technician)",
    badge: "Technician",
    description: "Field inspections, defect logging, maintenance execution, photo evidence and signatures.",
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
      "view:certificates"
    ]
  },
  "auditor": {
    name: "Dr. Arvind Menon (Independent Auditor)",
    badge: "Auditor",
    description: "Read-only access to asset logs, compliance reports, BIS scores, and certificates.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
    fallback: "AM",
    defaultSite: "BLR-CAMPUS",
    permissions: [
      "view:dashboard",
      "view:compliance",
      "view:assets",
      "view:certificates",
      "view:audit-logs"
    ]
  },
  "executive": {
    name: "Siddharth Malhotra (Chief Risk Officer)",
    badge: "Executive",
    description: "High-level executive dashboard, multi-site compliance percentages, and risk scores.",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
    fallback: "SM",
    defaultSite: "ALL",
    permissions: [
      "view:dashboard",
      "view:executive-dashboard"
    ]
  }
};

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar: string;
  fallback: string;
}

export const USERS: User[] = (Object.keys(USER_ROLES) as UserRole[]).map((roleKey, idx) => ({
  id: `user-${idx + 1}`,
  name: USER_ROLES[roleKey].name,
  role: roleKey,
  avatar: USER_ROLES[roleKey].avatar,
  fallback: USER_ROLES[roleKey].fallback,
}));

export function hasPermission(role: UserRole, permission: Permission): boolean {
  const roleConfig = USER_ROLES[role];
  if (!roleConfig) return false;
  if (roleConfig.permissions.includes("full-access")) return true;
  return roleConfig.permissions.includes(permission);
}
