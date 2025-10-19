"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { VisitorManagementChecklist } from "./visitor-management-checklist";
import { PantryChecklist } from "./general-admin/pantry-checklist";
import { MailroomChecklist } from "./general-admin/mailroom-checklist";
import { AssetTaggingChecklist } from "./general-admin/asset-tagging-checklist";
import { AdminLogsChecklist } from "./general-admin/admin-logs-checklist";
import { Users, Utensils, Mail, Tag, BookText, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

type AdminModule =
  | "visitor"
  | "pantry"
  | "mailroom"
  | "assetTagging"
  | "adminLogs";

const modules: { id: AdminModule; name: string; icon: React.ElementType }[] = [
  { id: "visitor", name: "Visitor Management", icon: Users },
  { id: "pantry", name: "Pantry Checks", icon: Utensils },
  { id: "mailroom", name: "Mailroom Audits", icon: Mail },
  { id: "assetTagging", name: "Asset Tagging", icon: Tag },
  { id: "adminLogs", name: "Admin Logs", icon: BookText },
];

export function GeneralAdminTab() {
  const [selectedModule, setSelectedModule] = useState<AdminModule | null>(null);

  const renderModuleContent = () => {
    switch (selectedModule) {
      case "visitor":
        return <VisitorManagementChecklist />;
      case "pantry":
        return <PantryChecklist />;
      case "mailroom":
        return <MailroomChecklist />;
      case "assetTagging":
        return <AssetTaggingChecklist />;
      case "adminLogs":
        return <AdminLogsChecklist />;
      default:
        return (
          <div className="flex items-center justify-center rounded-lg border border-dashed p-12 text-center">
            <p>Checklist for this module is coming soon.</p>
          </div>
        );
    }
  };

  if (selectedModule) {
    const moduleName = modules.find(m => m.id === selectedModule)?.name || "General Admin";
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
