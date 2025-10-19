"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, DoorOpen, Fence, Building, PackageSearch, Video, ShieldAlert, AlarmClock } from "lucide-react";
import { AccessControlChecklist } from "./security/access-control-checklist";
import { BuildingPatrolsChecklist } from "./security/building-patrols-checklist";
import { PerimeterChecksChecklist } from "./security/perimeter-checks-checklist";
import { ParcelScreeningChecklist } from "./security/parcel-screening-checklist";
import { SurveillanceSystemChecklist } from "./security/surveillance-system-checklist";
import { IncidentReportingChecklist } from "./security/incident-reporting-checklist";
import { EmergencyProceduresChecklist } from "./security/emergency-procedures-checklist";


type SecurityModule =
  | "accessControl"
  | "perimeter"
  | "patrols"
  | "parcels"
  | "surveillance"
  | "incidents"
  | "emergency";

const modules: { id: SecurityModule; name: string; icon: React.ElementType }[] = [
  { id: "accessControl", name: "Access Control", icon: DoorOpen },
  { id: "perimeter", name: "Perimeter Checks", icon: Fence },
  { id: "patrols", name: "Building Patrols", icon: Building },
  { id: "parcels", name: "Parcel Screening", icon: PackageSearch },
  { id: "surveillance", name: "Surveillance System", icon: Video },
  { id: "incidents", name: "Incident Reporting", icon: ShieldAlert },
  { id: "emergency", name: "Emergency Procedures", icon: AlarmClock },
];

export function SecurityTab() {
  const [selectedModule, setSelectedModule] = useState<SecurityModule | null>(null);

  const renderModuleContent = () => {
    switch (selectedModule) {
      case "accessControl":
        return <AccessControlChecklist />;
      case "patrols":
        return <BuildingPatrolsChecklist />;
      case "perimeter":
        return <PerimeterChecksChecklist />;
      case "parcels":
        return <ParcelScreeningChecklist />;
      case "surveillance":
        return <SurveillanceSystemChecklist />;
      case "incidents":
        return <IncidentReportingChecklist />;
      case "emergency":
        return <EmergencyProceduresChecklist />;
      default:
        return (
          <div className="flex items-center justify-center rounded-lg border border-dashed p-12 text-center">
            <p>Checklist for this module is coming soon.</p>
          </div>
        );
    }
  };

  if (selectedModule) {
    const moduleName = modules.find(m => m.id === selectedModule)?.name || "Security";
    return (
      <div>
        <Button variant="ghost" onClick={() => setSelectedModule(null)} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Security Modules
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
