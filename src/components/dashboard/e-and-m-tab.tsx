"use client";

import { FacilityModuleContainer, SubModuleConfig } from "@/components/facilities/facility-module-container";
import { 
  incomerMainsChecklist,
  dgSetDailyChecklist,
  dgSetWeeklyChecklist,
  dgSetMonthlyChecklist,
  pumpsChecklist,
  transformerChecklist,
  mccPanelsChecklist,
  distributionPanelsChecklist,
  lightingPanelsChecklist,
  upsChecklist,
  batteriesChecklist,
  yardFacadeLightingChecklist,
  emergencyLightingChecklist
} from "@/lib/data";
import { Zap, Rss, Waves, Sigma, Combine, Network, Lightbulb, Wind, BatteryCharging } from "lucide-react";

const eAndMSubModules: SubModuleConfig[] = [
  {
    id: "dgSet",
    name: "DG Set & Power Backup",
    icon: Rss,
    description: "Diesel generators, auto-mains failure (AMF) synchronizer, fuel and battery health.",
    items: dgSetDailyChecklist,
    frequencies: {
      daily: dgSetDailyChecklist,
      weekly: dgSetWeeklyChecklist,
      monthly: dgSetMonthlyChecklist,
    }
  },
  {
    id: "incomerMains",
    name: "HT/LT Incomer Mains",
    icon: Zap,
    description: "Main electricity incomer breakers, energy meters, voltage and frequency stability.",
    items: incomerMainsChecklist,
  },
  {
    id: "transformer",
    name: "Power Transformers & Substation",
    icon: Sigma,
    description: "Oil temperature, winding temperature, silica gel breather, and tap changer status.",
    items: transformerChecklist,
  },
  {
    id: "mccPanels",
    name: "Motor Control Center (MCC)",
    icon: Combine,
    description: "Star-Delta starters, VFD drives, contactors and thermal overload relays.",
    items: mccPanelsChecklist,
  },
  {
    id: "distributionPanels",
    name: "Main Distribution Boards (MDB)",
    icon: Network,
    description: "Circuit breaker status, phase balance, busbar thermal scans and earthing continuity.",
    items: distributionPanelsChecklist,
  },
  {
    id: "ups",
    name: "Uninterruptible Power Supply (UPS)",
    icon: Wind,
    description: "Inverter efficiency, bypass status, load harmonics and battery run-time test.",
    items: upsChecklist,
  },
  {
    id: "batteries",
    name: "Battery Banks & DC Chargers",
    icon: BatteryCharging,
    description: "Cell electrolyte levels, float voltage, specific gravity, and terminal torquing.",
    items: batteriesChecklist,
  },
  {
    id: "pumps",
    name: "Domestic & Sewage Pumps",
    icon: Waves,
    description: "Submersible dewatering pumps, sewage lifting stations, and float switches.",
    items: pumpsChecklist,
  },
  {
    id: "lightingPanels",
    name: "Internal Lighting Panels",
    icon: Lightbulb,
    description: "Floor lighting distribution boards, timers, and DALI lighting controllers.",
    items: lightingPanelsChecklist,
  },
  {
    id: "yardFacadeLighting",
    name: "Yard & Facade Lighting",
    icon: Lightbulb,
    description: "Perimeter high-mast lighting, facade architectural luminaires and photocell sensors.",
    items: yardFacadeLightingChecklist,
  },
  {
    id: "emergencyLighting",
    name: "Central Emergency & Exit Lights",
    icon: Lightbulb,
    description: "Internal battery backup testing, 90-minute discharge test, and escape route illumination.",
    items: emergencyLightingChecklist,
  },
];

export function EAndMTab() {
  return (
    <FacilityModuleContainer
      moduleType="eandm"
      moduleTitle="Electrical & Mechanical (E & M)"
      moduleDescription="Supervisory monitoring, daily technician telemetry, breaker status, generator load testing, and electrical safety logs."
      subModules={eAndMSubModules}
    />
  );
}
