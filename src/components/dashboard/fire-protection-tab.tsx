"use client";

import { FacilityModuleContainer, SubModuleConfig } from "@/components/facilities/facility-module-container";
import { 
  hydrantChecklist,
  pumpHouseChecklist,
  sprinklerChecklist,
  wetRiserChecklist,
  hoseReelChecklist,
  valvesChecklist,
  waterTankChecklist,
  yardHydrantChecklist,
  fireExtinguisherChecklist
} from "@/lib/data";
import { Flame, Droplets, SprayCan, Wind, Fan, Siren, HardHat, CheckSquare, Shield } from "lucide-react";

const fireSubModules: SubModuleConfig[] = [
  {
    id: "hydrants",
    name: "Fire Hydrants & Standpipes",
    icon: Flame,
    description: "Inspection of landing valves, coupling, pressure test and canvas hose boxes.",
    items: hydrantChecklist,
  },
  {
    id: "pumpHouse",
    name: "Fire Pump House",
    icon: Droplets,
    description: "Jockey, Main Electric and Diesel standby pump automated sequencing checks.",
    items: pumpHouseChecklist,
  },
  {
    id: "sprinklers",
    name: "Automatic Sprinkler System",
    icon: SprayCan,
    description: "Inspect sprinkler bulb integrity, flow switches, control valves and pipe pressure.",
    items: sprinklerChecklist,
  },
  {
    id: "wetRisers",
    name: "Wet Risers & Downcomers",
    icon: Wind,
    description: "Multi-floor riser pressure testing, air release valves, and breeching inlet checks.",
    items: wetRiserChecklist,
  },
  {
    id: "hoseReels",
    name: "First-Aid Hose Reels",
    icon: Fan,
    description: "30m high-pressure rubber hose reel rotation, nozzle shut-off and leak verification.",
    items: hoseReelChecklist,
  },
  {
    id: "valves",
    name: "Sectional & Butterfly Valves",
    icon: Siren,
    description: "Supervised isolation valves, tamper switches and alarm check valve operational tests.",
    items: valvesChecklist,
  },
  {
    id: "waterTanks",
    name: "Dedicated Fire Water Tanks",
    icon: HardHat,
    description: "Underground static water reservoir and rooftop overhead tank capacity audit.",
    items: waterTankChecklist,
  },
  {
    id: "yardHydrants",
    name: "Perimeter Yard Hydrants",
    icon: CheckSquare,
    description: "External boundary ring hydrant accessibility, blank caps and pit drainage.",
    items: yardHydrantChecklist,
  },
  {
    id: "fireExtinguishers",
    name: "Portable Fire Extinguishers",
    icon: Shield,
    description: "BIS IS 2190 / IS 15683 11-point visual inspection, pressure and seal verification.",
    items: fireExtinguisherChecklist,
  },
];

export function FireProtectionTab() {
  return (
    <FacilityModuleContainer
      moduleType="fire"
      moduleTitle="Fire Protection & Life Safety Systems"
      moduleDescription="Unified monitoring, technician inspection logs, defect reporting, and compliance approvals for active fire systems."
      subModules={fireSubModules}
    />
  );
}
