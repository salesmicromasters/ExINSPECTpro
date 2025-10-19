"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { USERS, USER_ROLES, type User, type Permission } from '@/lib/roles';

interface UserContextType {
  user: User;
  setUser: (user: User) => void;
  hasPermission: (permission: Permission) => boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User>(USERS[0]); // Default to the first user

  const hasPermission = (permission: Permission) => {
    const userRole = USER_ROLES[user.role];
    return userRole.permissions.includes(permission);
  };

  return (
    <UserContext.Provider value={{ user, setUser, hasPermission }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
