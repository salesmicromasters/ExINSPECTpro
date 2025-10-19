"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Thermometer, Wind, Snowflake, Droplets, ToyBrick, Gauge, Fan, Leaf } from "lucide-react";

import { ChillerChecklist } from "./hvac/chiller-checklist";
import { CoolingTowerChecklist } from "./hvac/cooling-tower-checklist";
import { CondenserChecklist } from "./hvac/condenser-checklist";
import { AHUChecklist } from "./hvac/ahu-checklist";
import { FCUChecklist } from "./hvac/fcu-checklist";
import { RoomTemperatureChecklist } from "./hvac/room-temperature-checklist";
import { VentilationFansChecklist } from "./hvac/ventilation-fans-checklist";
import { AirQualitySensorsChecklist } from "./hvac/air-quality-sensors-checklist";


type HVACModule =
  | "chiller"
  | "coolingTower"
  | "condenser"
  | "ahu"
  | "fcu"
  | "roomTemp"
  | "ventilation"
  | "airQuality";

const modules: { id: HVACModule; name: string; icon: React.ElementType }[] = [
  { id: "chiller", name: "Chiller", icon: Snowflake },
  { id: "coolingTower", name: "Cooling Towers", icon: Wind },
  { id: "condenser", name: "Condenser", icon: Droplets },
  { id: "ahu", name: "AHUs", icon: ToyBrick },
  { id: "fcu", name: "FCUs", icon: Gauge },
  { id: "roomTemp", name: "Room Temperature", icon: Thermometer },
  { id: "ventilation", name: "Ventilation Fans", icon: Fan },
  { id: "airQuality", name: "Air Quality Sensors", icon: Leaf },
];

export function HVACTab() {
  const [selectedModule, setSelectedModule] = useState<HVACModule | null>(null);

  const renderModuleContent = () => {
    switch (selectedModule) {
      case "chiller":
        return <ChillerChecklist />;
      case "coolingTower":
        return <CoolingTowerChecklist />;
      case "condenser":
        return <CondenserChecklist />;
      case "ahu":
        return <AHUChecklist />;
      case "fcu":
        return <FCUChecklist />;
      case "roomTemp":
        return <RoomTemperatureChecklist />;
      case "ventilation":
        return <VentilationFansChecklist />;
      case "airQuality":
        return <AirQualitySensorsChecklist />;
      default:
        return (
          <div className="flex items-center justify-center rounded-lg border border-dashed p-12 text-center">
            <p>Checklist for this module is coming soon.</p>
          </div>
        );
    }
  };

  if (selectedModule) {
    const moduleName = modules.find(m => m.id === selectedModule)?.name || "HVAC";
    return (
      <div>
        <Button variant="ghost" onClick={() => setSelectedModule(null)} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to HVAC Modules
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
