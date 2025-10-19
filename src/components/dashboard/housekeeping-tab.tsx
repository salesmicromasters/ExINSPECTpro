"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Paintbrush, ShowerHead, Coffee, GlassWater, Sofa, Package, FileText } from "lucide-react";
import { GeneralHousekeepingChecklist } from "./housekeeping/general-housekeeping-checklist";
import { WashroomCleaningChecklist } from "./housekeeping/washroom-cleaning-checklist";
import { CoffeeMachineChecklist } from "./housekeeping/coffee-machine-checklist";
import { WaterDispenserChecklist } from "./housekeeping/water-dispenser-checklist";
import { OfficeUpkeepingChecklist } from "./housekeeping/office-upkeeping-checklist";
import { ConsumablesManagementChecklist } from "./housekeeping/consumables-management-checklist";

type HousekeepingModule =
  | "general"
  | "washroom"
  | "coffee"
  | "water"
  | "office"
  | "consumables"
  | "reporting";

const modules: { id: HousekeepingModule; name: string; icon: React.ElementType }[] = [
  { id: "general", name: "General Housekeeping", icon: Paintbrush },
  { id: "washroom", name: "Washroom Cleaning", icon: ShowerHead },
  { id: "coffee", name: "Coffee Vending Machine", icon: Coffee },
  { id: "water", name: "Water Dispenser Checks", icon: GlassWater },
  { id: "office", name: "Office Upkeeping", icon: Sofa },
  { id: "consumables", name: "Consumables Management", icon: Package },
  { id: "reporting", name: "Reporting & Escalation", icon: FileText },
];

export function HousekeepingTab() {
  const [selectedModule, setSelectedModule] = useState<HousekeepingModule | null>(null);

  const renderModuleContent = () => {
    switch (selectedModule) {
      case "general":
        return <GeneralHousekeepingChecklist />;
      case "washroom":
        return <WashroomCleaningChecklist />;
      case "coffee":
        return <CoffeeMachineChecklist />;
      case "water":
        return <WaterDispenserChecklist />;
      case "office":
        return <OfficeUpkeepingChecklist />;
      case "consumables":
        return <ConsumablesManagementChecklist />;
      default:
        return (
          <div className="flex items-center justify-center rounded-lg border border-dashed p-12 text-center">
            <p>Checklist for this module is coming soon.</p>
          </div>
        );
    }
  };

  if (selectedModule) {
    const moduleName = modules.find(m => m.id === selectedModule)?.name || "Housekeeping";
    return (
      <div>
        <Button variant="ghost" onClick={() => setSelectedModule(null)} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to {moduleName}
        </Button>
        {renderModuleContent()}
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Module Dashboard</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {modules.map((mod) => (
          <Card
            key={mod.id}
            onClick={() => setSelectedModule(mod.id)}
            className="flex cursor-pointer flex-col items-center justify-center p-6 transition-all hover:shadow-lg hover:ring-2 hover:ring-primary"
          >
            <mod.icon className="mb-2 h-8 w-8 text-primary" />
            <p className="text-center text-sm font-medium">{mod.name}</p>
          </Card>
        ))}
      </CardContent>
    </Card>
  );
}
