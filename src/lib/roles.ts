export type UserRole = "corporate-head" | "facility-manager" | "inspector";

export type Permission = 
  | "view:corporate-dashboard"
  | "view:facility-dashboard"
  | "view:asset-map"
  | "edit:assets";

export const USER_ROLES: Record<UserRole, { name: string; permissions: Permission[] }> = {
  "corporate-head": {
    name: "Corporate Facility Head",
    permissions: ["view:corporate-dashboard"],
  },
  "facility-manager": {
    name: "Facility Manager",
    permissions: ["view:facility-dashboard", "view:asset-map", "edit:assets"],
  },
  "inspector": {
    name: "Inspector",
    permissions: ["view:facility-dashboard"],
  },
};

export interface User {
    id: string;
    name: string;
    role: UserRole;
    avatar: string;
    fallback: string;
}

export const USERS: User[] = [
    { id: "user-1", name: "Mei Lin", role: "corporate-head", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704a", fallback: "ML" },
    { id: "user-2", name: "Raj Patel", role: "facility-manager", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704e", fallback: "RP" },
    { id: "user-3", name: "John Doe", role: "inspector", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704f", fallback: "JD" },
];
