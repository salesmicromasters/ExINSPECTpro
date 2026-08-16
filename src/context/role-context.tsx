"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { UserRole, USER_ROLES, Permission, hasPermission, USERS, User } from "@/lib/roles";

interface RoleContextType {
  currentRole: UserRole;
  currentUser: User;
  setRole: (role: UserRole) => void;
  can: (permission: Permission) => boolean;
  roleConfig: typeof USER_ROLES[UserRole];
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const [currentRole, setCurrentRole] = useState<UserRole>("admin");

  useEffect(() => {
    const saved = localStorage.getItem("exinspectpro_current_role");
    if (saved && saved in USER_ROLES) {
      setCurrentRole(saved as UserRole);
    }
  }, []);

  const setRole = (role: UserRole) => {
    setCurrentRole(role);
    localStorage.setItem("exinspectpro_current_role", role);
  };

  const currentUser = USERS.find(u => u.role === currentRole) || USERS[0];
  const roleConfig = USER_ROLES[currentRole];

  const can = (permission: Permission) => hasPermission(currentRole, permission);

  return (
    <RoleContext.Provider value={{ currentRole, currentUser, setRole, can, roleConfig }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error("useRole must be used within a RoleProvider");
  }
  return context;
}
