"use client";

import { FacilityModuleContainer, SubModuleConfig } from "@/components/facilities/facility-module-container";
import { 
  visitorDailyChecks,
  visitorWeeklyChecks,
  visitorMonthlyChecks,
  pantryDailyChecks,
  pantryWeeklyChecks,
  mailroomDailyChecks,
  mailroomWeeklyChecks,
  assetTaggingDailyChecks,
  assetTaggingMonthlyChecks,
  adminLogsDailyChecks,
  adminLogsWeeklyChecks
} from "@/lib/data";
import { Users, Utensils, Mail, Tag, BookText } from "lucide-react";

const generalAdminSubModules: SubModuleConfig[] = [
  {
    id: "visitor",
    name: "Visitor Management & Gate Pass",
    icon: Users,
    description: "Daily visitor kiosk check, NDA signing compliance, escort badge logs, and contractor passes.",
    items: visitorDailyChecks,
    frequencies: {
      daily: visitorDailyChecks,
      weekly: visitorWeeklyChecks,
      monthly: visitorMonthlyChecks,
    }
  },
  {
    id: "pantry",
    name: "Pantry & Cafeteria Hygiene",
    icon: Utensils,
    description: "Refrigerator temperature logs, cutlery sterilization, food waste segregation and water audits.",
    items: pantryDailyChecks,
    frequencies: {
      daily: pantryDailyChecks,
      weekly: pantryWeeklyChecks,
    }
  },
  {
    id: "mailroom",
    name: "Mailroom & Inbound Dispatch",
    icon: Mail,
    description: "Courier inbound logging, package sorting, chain-of-custody signatures and sensitive document storage.",
    items: mailroomDailyChecks,
    frequencies: {
      daily: mailroomDailyChecks,
      weekly: mailroomWeeklyChecks,
    }
  },
  {
    id: "assetTagging",
    name: "Fixed Asset Tagging & Barcode Audits",
    icon: Tag,
    description: "Verify physical QR asset tags, barcode legibility, asset relocation register and missing tags.",
    items: assetTaggingDailyChecks,
    frequencies: {
      daily: assetTaggingDailyChecks,
      monthly: assetTaggingMonthlyChecks,
    }
  },
  {
    id: "adminLogs",
    name: "Central Administration Registers",
    icon: BookText,
    description: "Shift handover register, master key issuance logs, petty cash vouchers and office stationery.",
    items: adminLogsDailyChecks,
    frequencies: {
      daily: adminLogsDailyChecks,
      weekly: adminLogsWeeklyChecks,
    }
  },
];

export function GeneralAdminTab() {
  return (
    <FacilityModuleContainer
      moduleType="admin"
      moduleTitle="General Administration & Facility Services"
      moduleDescription="Reception desk audits, mailroom chain-of-custody, pantry hygiene compliance, asset tagging, and administrative shift logs."
      subModules={generalAdminSubModules}
    />
  );
}
