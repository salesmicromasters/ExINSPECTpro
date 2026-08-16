"use client";

import { FacilityModuleContainer, SubModuleConfig } from "@/components/facilities/facility-module-container";
import { 
  accessControlDailyChecks,
  accessControlWeeklyChecks,
  accessControlMonthlyChecks,
  buildingPatrolsChecklist,
  perimeterChecksChecklist,
  parcelScreeningChecklist,
  surveillanceSystemChecklist,
  incidentReportingChecklist,
  emergencyProceduresChecklist
} from "@/lib/data";
import { DoorOpen, Fence, Building, PackageSearch, Video, ShieldAlert, AlarmClock } from "lucide-react";

const securitySubModules: SubModuleConfig[] = [
  {
    id: "accessControl",
    name: "Access Control & Turnstiles",
    icon: DoorOpen,
    description: "RFID badge readers, biometric scanners, magnetic door locks and emergency release buttons.",
    items: accessControlDailyChecks,
    frequencies: {
      daily: accessControlDailyChecks,
      weekly: accessControlWeeklyChecks,
      monthly: accessControlMonthlyChecks,
    }
  },
  {
    id: "surveillance",
    name: "CCTV & Video Surveillance",
    icon: Video,
    description: "NVR storage retention (30 days), PTZ camera feeds, night vision IR and blind spot audit.",
    items: surveillanceSystemChecklist,
  },
  {
    id: "perimeter",
    name: "Perimeter Fencing & Intrusion",
    icon: Fence,
    description: "Electric fencing, razor wire, infrared beam sensors, and boundary security illumination.",
    items: perimeterChecksChecklist,
  },
  {
    id: "patrols",
    name: "Security Guard Patrol Verification",
    icon: Building,
    description: "NFC guard tour wand checkpoints, staircase inspections, and terrace door locking.",
    items: buildingPatrolsChecklist,
  },
  {
    id: "parcels",
    name: "Mail & Parcel Screening",
    icon: PackageSearch,
    description: "X-ray baggage scanner calibration, hand-held metal detectors (HHMD), and courier logs.",
    items: parcelScreeningChecklist,
  },
  {
    id: "incidents",
    name: "Security Incident Logs",
    icon: ShieldAlert,
    description: "Log unauthorized entry attempts, vehicle tailgate violations, and tailgating incidents.",
    items: incidentReportingChecklist,
  },
  {
    id: "emergency",
    name: "Emergency Evacuation Systems",
    icon: AlarmClock,
    description: "Public address (PA) system audibility, emergency strobe flashers, and assembly points.",
    items: emergencyProceduresChecklist,
  },
];

export function SecurityTab() {
  return (
    <FacilityModuleContainer
      moduleType="security"
      moduleTitle="Security, Surveillance & Guard Operations"
      moduleDescription="On-duty guard checkpoints, perimeter intrusion audit, access control health, and physical security compliance logs."
      subModules={securitySubModules}
    />
  );
}
