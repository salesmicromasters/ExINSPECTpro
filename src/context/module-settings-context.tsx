"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface ModuleSettings {
  generalAdmin: boolean;
  housekeeping: boolean;
  security: boolean;
  fireProtection: boolean;
  eAndM: boolean;
  hvac: boolean;
  safetyAndCompliance: boolean;
  utilities: boolean;
}

interface ModuleSettingsContextType {
  settings: ModuleSettings;
  setSettings: React.Dispatch<React.SetStateAction<ModuleSettings>>;
}

const defaultSettings: ModuleSettings = {
  generalAdmin: true,
  housekeeping: true,
  security: true,
  fireProtection: true,
  eAndM: true,
  hvac: true,
  safetyAndCompliance: true,
  utilities: true,
};

const ModuleSettingsContext = createContext<ModuleSettingsContextType | undefined>(undefined);

export const ModuleSettingsProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState<ModuleSettings>(defaultSettings);

  return (
    <ModuleSettingsContext.Provider value={{ settings, setSettings }}>
      {children}
    </ModuleSettingsContext.Provider>
  );
};

export const useModuleSettings = () => {
  const context = useContext(ModuleSettingsContext);
  if (context === undefined) {
    throw new Error('useModuleSettings must be used within a ModuleSettingsProvider');
  }
  return context;
};
