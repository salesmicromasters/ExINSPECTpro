"use client";

import { FacilityModuleContainer, SubModuleConfig } from "@/components/facilities/facility-module-container";
import { 
  parkingLotDailyChecklist,
  parkingLotWeeklyChecklist,
  gardenDailyChecklist,
  gardenWeeklyChecklist,
  waterSupplyDailyChecklist,
  drainageWeeklyChecklist,
  meterMonitoringMonthlyChecklist
} from "@/lib/data";
import { Car, Flower, Droplets, Plug, BarChart } from "lucide-react";

const utilitiesSubModules: SubModuleConfig[] = [
  {
    id: "waterSupply",
    name: "Water Supply & Storage Tanks",
    icon: Droplets,
    description: "Raw water reservoir levels, hydro-pneumatic pressure tanks, and potable water potability.",
    items: waterSupplyDailyChecklist,
    frequencies: {
      daily: waterSupplyDailyChecklist,
    }
  },
  {
    id: "parking",
    name: "Parking Lot & Traffic Management",
    icon: Car,
    description: "Speed ramps, EV charging stations, boom barriers, and parking sensor telemetry.",
    items: parkingLotDailyChecklist,
    frequencies: {
      daily: parkingLotDailyChecklist,
      weekly: parkingLotWeeklyChecklist,
    }
  },
  {
    id: "meters",
    name: "Utility Energy & Water Meters",
    icon: BarChart,
    description: "Daily KWh electric meter readings, DG unit logs, and municipal water flow meters.",
    items: meterMonitoringMonthlyChecklist,
    frequencies: {
      monthly: meterMonitoringMonthlyChecklist,
    }
  },
  {
    id: "drainage",
    name: "Storm Water & Sewage Drainage",
    icon: Plug,
    description: "Sump pits, grease traps, rainwater harvesting filters and municipal connection check.",
    items: drainageWeeklyChecklist,
    frequencies: {
      weekly: drainageWeeklyChecklist,
    }
  },
  {
    id: "garden",
    name: "Landscaping & Automated Irrigation",
    icon: Flower,
    description: "Sprinkler timer valves, landscape illumination, and green area maintenance.",
    items: gardenDailyChecklist,
    frequencies: {
      daily: gardenDailyChecklist,
      weekly: gardenWeeklyChecklist,
    }
  },
];

export function UtilitiesTab() {
  return (
    <FacilityModuleContainer
      moduleType="utilities"
      moduleTitle="Utilities, Water & Parking Infrastructure"
      moduleDescription="Central resource auditing, water management, electric sub-metering, and civil facility infrastructure maintenance."
      subModules={utilitiesSubModules}
    />
  );
}
