"use client";

import { FacilityModuleContainer, SubModuleConfig } from "@/components/facilities/facility-module-container";
import { 
  chillerChecklist,
  coolingTowerChecklist,
  condenserChecklist,
  ahuChecklist,
  fcuChecklist,
  roomTemperatureChecklist,
  ventilationFansChecklist,
  airQualitySensorsChecklist
} from "@/lib/data";
import { Snowflake, Wind, Droplets, ToyBrick, Gauge, Thermometer, Fan, Leaf } from "lucide-react";

const hvacSubModules: SubModuleConfig[] = [
  {
    id: "chillers",
    name: "Central Chillers & Compressors",
    icon: Snowflake,
    description: "Centrifugal & Screw chillers, refrigerant suction/discharge pressures, delta T, and oil level.",
    items: chillerChecklist,
  },
  {
    id: "coolingTowers",
    name: "Induced Draft Cooling Towers",
    icon: Wind,
    description: "Cooling tower basin water level, fan vibration, drift eliminators and biocide dosing.",
    items: coolingTowerChecklist,
  },
  {
    id: "condensers",
    name: "Condenser Water Pumps",
    icon: Droplets,
    description: "Condenser water flow rate, strainers, mechanical seal leakage and head pressure.",
    items: condenserChecklist,
  },
  {
    id: "ahu",
    name: "Air Handling Units (AHUs)",
    icon: ToyBrick,
    description: "Blower belt tension, cooling coil condensate drain, HEPA/pre-filters and static pressure.",
    items: ahuChecklist,
  },
  {
    id: "fcu",
    name: "Fan Coil Units (FCUs)",
    icon: Gauge,
    description: "Thermostat calibration, 3-speed fan motor, 2-way valve modulation and air throw.",
    items: fcuChecklist,
  },
  {
    id: "roomTemp",
    name: "Room & Server Farm Thermal Zones",
    icon: Thermometer,
    description: "Precision temperature & relative humidity (RH%) logging across critical server rooms.",
    items: roomTemperatureChecklist,
  },
  {
    id: "ventilation",
    name: "Basement & Car Park Jet Fans",
    icon: Fan,
    description: "CO sensor interlock testing, dual-speed ventilation fans, and smoke purge dampers.",
    items: ventilationFansChecklist,
  },
  {
    id: "airQuality",
    name: "Indoor Air Quality (IAQ) & PM2.5",
    icon: Leaf,
    description: "Real-time PM2.5, PM10, TVOC, CO2 parts per million (ppm) ambient air standards.",
    items: airQualitySensorsChecklist,
  },
];

export function HVACTab() {
  return (
    <FacilityModuleContainer
      moduleType="hvac"
      moduleTitle="Heating, Ventilation & Air Conditioning (HVAC)"
      moduleDescription="Chiller plant performance logs, AHU filter maintenance, cleanroom airflow, and ASHRAE thermal comfort oversight."
      subModules={hvacSubModules}
    />
  );
}
