"use client";

import { useModuleSettings, type ModuleSettings } from "@/context/module-settings-context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Settings } from "lucide-react";

const moduleLabels: Record<keyof ModuleSettings, string> = {
  generalAdmin: "General Admin",
  housekeeping: "Housekeeping",
  security: "Security",
  fireProtection: "Fire Protection",
  eAndM: "E & M",
  hvac: "HVAC",
  safetyAndCompliance: "Safety & Compliance",
  utilities: "Utilities",
};

export function ModuleSettingsPage() {
  const { settings, setSettings } = useModuleSettings();

  const handleToggle = (module: keyof ModuleSettings) => {
    setSettings((prevSettings) => ({
      ...prevSettings,
      [module]: !prevSettings[module],
    }));
  };

  return (
    <div>
      <div className="mb-4">
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Settings
        </h1>
        <p className="text-muted-foreground">
          Manage your facility's modules and application settings.
        </p>
      </div>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Settings className="h-6 w-6" />
            <CardTitle>Module Management</CardTitle>
          </div>
          <CardDescription>Enable or disable modules for your facility.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
          {(Object.keys(settings) as Array<keyof ModuleSettings>).map((key) => (
            <div key={key} className="flex items-center justify-between space-x-2 rounded-lg border p-4">
              <Label htmlFor={key} className="flex flex-col space-y-1">
                <span className="font-medium">{moduleLabels[key]}</span>
                <span className="text-xs font-normal leading-snug text-muted-foreground">
                  {settings[key] ? "Enabled" : "Disabled"}
                </span>
              </Label>
              <Switch
                id={key}
                checked={settings[key]}
                onCheckedChange={() => handleToggle(key)}
              />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
