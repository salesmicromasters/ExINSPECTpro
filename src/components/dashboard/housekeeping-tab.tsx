"use client";

import { FacilityModuleContainer, SubModuleConfig } from "@/components/facilities/facility-module-container";
import { 
  generalHousekeepingDaily,
  washroomCleaningDaily,
  coffeeMachineDaily,
  waterDispenserDaily,
  officeUpkeepingDaily,
  officeUpkeepingWeekly,
  officeUpkeepingMonthly,
  consumablesManagementChecklist
} from "@/lib/data";
import { Paintbrush, ShowerHead, Coffee, GlassWater, Sofa, Package } from "lucide-react";

const housekeepingSubModules: SubModuleConfig[] = [
  {
    id: "washroom",
    name: "Washroom Sanitization & Hygiene",
    icon: ShowerHead,
    description: "Deep sanitization of restrooms, antibacterial handwash refills, mirrors, and exhaust checks.",
    items: washroomCleaningDaily,
  },
  {
    id: "general",
    name: "General Floor & Workspace Cleaning",
    icon: Paintbrush,
    description: "Dusting, wet vacuuming, floor scrubbing, glass partition buffing and garbage clearing.",
    items: generalHousekeepingDaily,
  },
  {
    id: "office",
    name: "Office Upkeeping & Ergonomics",
    icon: Sofa,
    description: "Workstation sanitization, conference room readiness, cafeteria tables and chair upholstery.",
    items: officeUpkeepingDaily,
    frequencies: {
      daily: officeUpkeepingDaily,
      weekly: officeUpkeepingWeekly,
      monthly: officeUpkeepingMonthly,
    }
  },
  {
    id: "consumables",
    name: "Cleaning Chemical & Consumables Stock",
    icon: Package,
    description: "Chemical inventory audits, biodegradable bin liners, microfiber cloths and PPE gloves.",
    items: consumablesManagementChecklist,
  },
  {
    id: "water",
    name: "Drinking Water Dispensers",
    icon: GlassWater,
    description: "RO water dispenser tray cleaning, UV lamp status, hot/cold temperature tests and filter life.",
    items: waterDispenserDaily,
  },
  {
    id: "coffee",
    name: "Cafeteria Vending & Coffee Stations",
    icon: Coffee,
    description: "Milk line steam flushing, bean hopper hygiene, drip tray emptying and descaling log.",
    items: coffeeMachineDaily,
  },
];

export function HousekeepingTab() {
  return (
    <FacilityModuleContainer
      moduleType="housekeeping"
      moduleTitle="Housekeeping, Sanitization & Facility Hygiene"
      moduleDescription="On-ground janitorial audit logs, restroom cleanliness verification, chemical stock levels, and pest control hygiene scores."
      subModules={housekeepingSubModules}
    />
  );
}
