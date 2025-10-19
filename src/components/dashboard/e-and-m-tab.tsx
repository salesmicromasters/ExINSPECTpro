"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Zap, CircuitBoard, Lightbulb, BatteryCharging, Wind, Waves, Network, Rss, Combine, Sigma } from "lucide-react";

import { IncomerMainsChecklist } from "./e-and-m/incomer-mains-checklist";
import { DGRoomChecklist } from "./e-and-m/dg-room-checklist";
import { DGTankChecklist } from "./e-and-m/dg-tank-checklist";
import { PumpsChecklist } from "./e-and-m/pumps-checklist";
import { TransformerChecklist } from "./e-and-m/transformer-checklist";
import { MCCPanelsChecklist } from "./e-and-m/mcc-panels-checklist";
import { DistributionPanelsChecklist } from "./e-and-m/distribution-panels-checklist";
import { LightingPanelsChecklist } from "./e-and-m/lighting-panels-checklist";
import { UPSChecklist } from "./e-and-m/ups-checklist";
import { BatteriesChecklist } from "./e-and-m/batteries-checklist";
import { YardFacadeLightingChecklist } from "./e-and-m/yard-facade-lighting-checklist";
import { EmergencyLightingChecklist } from "./e-and-m/emergency-lighting-checklist";

type EAndMModule =
  | "incomerMains"
  | "dgRoom"
  | "dgTank"
  | "pumps"
  | "transformer"
  | "mccPanels"
  | "distributionPanels"
  | "lightingPanels"
  | "ups"
  | "batteries"
  | "yardFacadeLighting"
  | "emergencyLighting";

const modules: { id: EAndMModule; name: string; icon: React.ElementType }[] = [
  { id: "incomerMains", name: "Incomer Mains", icon: Zap },
  { id: "dgRoom", name: "DG Room", icon: Rss },
  { id: "dgTank", name: "DG Tank", icon: Combine },
  { id: "pumps", name: "Pumps", icon: Waves },
  { id: "transformer", name: "Transformer", icon: Sigma },
  { id: "mccPanels", name: "MCC Panels", icon: CircuitBoard },
  { id: "distributionPanels", name: "Distribution Panels", icon: Network },
  { id: "lightingPanels", name: "Lighting Panels", icon: Lightbulb },
  { id: "ups", name: "UPS", icon: Wind },
  { id: "batteries", name: "Batteries", icon: BatteryCharging },
  { id: "yardFacadeLighting", name: "Yard & Facade Lighting", icon: Lightbulb },
  { id: "emergencyLighting", name: "Emergency Lighting", icon: Lightbulb },
];

export function EAndMTab() {
  const [selectedModule, setSelectedModule] = useState<EAndMModule | null>(null);

  const renderModuleContent = () => {
    switch (selectedModule) {
      case "incomerMains":
        return <IncomerMainsChecklist />;
      case "dgRoom":
        return <DGRoomChecklist />;
      case "dgTank":
        return <DGTankChecklist />;
      case "pumps":
        return <PumpsChecklist />;
      case "transformer":
        return <TransformerChecklist />;
      case "mccPanels":
        return <MCCPanelsChecklist />;
      case "distributionPanels":
        return <DistributionPanelsChecklist />;
      case "lightingPanels":
        return <LightingPanelsChecklist />;
      case "ups":
        return <UPSChecklist />;
      case "batteries":
        return <BatteriesChecklist />;
      case "yardFacadeLighting":
        return <YardFacadeLightingChecklist />;
      case "emergencyLighting":
        return <EmergencyLightingChecklist />;
      default:
        return (
          <div className="flex items-center justify-center rounded-lg border border-dashed p-12 text-center">
            <p>Checklist for this module is coming soon.</p>
          </div>
        );
    }
  };

  if (selectedModule) {
    const moduleName = modules.find(m => m.id === selectedModule)?.name || "E & M";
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
