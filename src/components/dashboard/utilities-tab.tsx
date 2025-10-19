"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Car, Flower, Droplets, Plug, BarChart } from "lucide-react";

import { ParkingLotChecklist } from "./utilities/parking-lot-checklist";
import { GardenMaintenanceChecklist } from "./utilities/garden-maintenance-checklist";
import { WaterSupplyChecklist } from "./utilities/water-supply-checklist";
import { DrainageChecklist } from "./utilities/drainage-checklist";
import { MeterMonitoringChecklist } from "./utilities/meter-monitoring-checklist";

type UtilitiesModule =
  | "parking"
  | "garden"
  | "water"
  | "drainage"
  | "meters";

const modules: { id: UtilitiesModule; name: string; icon: React.ElementType }[] = [
  { id: "parking", name: "Parking Lot", icon: Car },
  { id: "garden", name: "Garden & Landscaping", icon: Flower },
  { id: "water", name: "Water Supply", icon: Droplets },
  { id: "drainage", name: "Drainage", icon: Plug },
  { id: "meters", name: "Meter Monitoring", icon: BarChart },
];

export function UtilitiesTab() {
  const [selectedModule, setSelectedModule] = useState<UtilitiesModule | null>(null);

  const renderModuleContent = () => {
    switch (selectedModule) {
      case "parking":
        return <ParkingLotChecklist />;
      case "garden":
        return <GardenMaintenanceChecklist />;
      case "water":
        return <WaterSupplyChecklist />;
      case "drainage":
        return <DrainageChecklist />;
      case "meters":
        return <MeterMonitoringChecklist />;
      default:
        return (
          <div className="flex items-center justify-center rounded-lg border border-dashed p-12 text-center">
            <p>Checklist for this module is coming soon.</p>
          </div>
        );
    }
  };

  if (selectedModule) {
    const moduleName = modules.find(m => m.id === selectedModule)?.name || "Utilities";
    return (
      <div>
        <Button variant="ghost" onClick={() => setSelectedModule(null)} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Utilities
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
