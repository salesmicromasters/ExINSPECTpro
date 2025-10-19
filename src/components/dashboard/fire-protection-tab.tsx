"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Flame, Droplets, Wind, Siren, CheckSquare, SprayCan, Fan, HardHat, Shield } from "lucide-react";

import { HydrantChecklist } from "./fire-protection/hydrant-checklist";
import { PumpHouseChecklist } from "./fire-protection/pump-house-checklist";
import { SprinklerChecklist } from "./fire-protection/sprinkler-checklist";
import { WetRiserChecklist } from "./fire-protection/wet-riser-checklist";
import { HoseReelChecklist } from "./fire-protection/hose-reel-checklist";
import { ValvesChecklist } from "./fire-protection/valves-checklist";
import { WaterTankChecklist } from "./fire-protection/water-tank-checklist";
import { YardHydrantChecklist } from "./fire-protection/yard-hydrant-checklist";
import { FireExtinguisherChecklist } from "./fire-protection/fire-extinguisher-checklist";

type FireProtectionModule =
  | "hydrants"
  | "pumpHouse"
  | "sprinklers"
  | "wetRisers"
  | "hoseReels"
  | "valves"
  | "waterTanks"
  | "yardHydrants"
  | "fireExtinguishers";

const modules: { id: FireProtectionModule; name: string; icon: React.ElementType }[] = [
  { id: "hydrants", name: "Fire Hydrants", icon: Flame },
  { id: "pumpHouse", name: "Pump House", icon: Droplets },
  { id: "sprinklers", name: "Sprinklers", icon: SprayCan },
  { id: "wetRisers", name: "Wet Risers", icon: Wind },
  { id: "hoseReels", name: "Hose Reels", icon: Fan },
  { id: "valves", name: "Valves", icon: Siren },
  { id: "waterTanks", name: "Water Tanks", icon: HardHat },
  { id: "yardHydrants", name: "Yard Hydrants", icon: CheckSquare },
  { id: "fireExtinguishers", name: "Fire Extinguishers", icon: Shield },
];

export function FireProtectionTab() {
  const [selectedModule, setSelectedModule] = useState<FireProtectionModule | null>(null);

  const renderModuleContent = () => {
    switch (selectedModule) {
      case "hydrants":
        return <HydrantChecklist />;
      case "pumpHouse":
        return <PumpHouseChecklist />;
      case "sprinklers":
        return <SprinklerChecklist />;
      case "wetRisers":
        return <WetRiserChecklist />;
      case "hoseReels":
        return <HoseReelChecklist />;
      case "valves":
        return <ValvesChecklist />;
      case "waterTanks":
        return <WaterTankChecklist />;
      case "yardHydrants":
        return <YardHydrantChecklist />;
      case "fireExtinguishers":
        return <FireExtinguisherChecklist />;
      default:
        return (
          <div className="flex items-center justify-center rounded-lg border border-dashed p-12 text-center">
            <p>Checklist for this module is coming soon.</p>
          </div>
        );
    }
  };

  if (selectedModule) {
    const moduleName = modules.find(m => m.id === selectedModule)?.name || "Fire Protection";
    return (
      <div>
        <Button variant="ghost" onClick={() => setSelectedModule(null)} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Fire Protection Modules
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
