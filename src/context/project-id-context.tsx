"use client";

import React, { createContext, useContext, ReactNode } from 'react';
import { useFirebase } from '@/firebase';

interface ProjectIdContextType {
  projectId: string | null;
}

const ProjectIdContext = createContext<ProjectIdContextType | undefined>(undefined);

export const ProjectIdProvider = ({ children }: { children: ReactNode }) => {
  const { firebaseApp } = useFirebase();
  const projectId = firebaseApp ? firebaseApp.options.projectId || null : null;

  return (
    <ProjectIdContext.Provider value={{ projectId }}>
      {children}
    </ProjectIdContext.Provider>
  );
};

export const useProjectId = () => {
  const context = useContext(ProjectIdContext);
  if (context === undefined) {
    throw new Error('useProjectId must be used within a ProjectIdProvider');
  }
  return context;
};
