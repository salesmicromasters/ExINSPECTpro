"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ShieldCheck, 
  FileCheck2, 
  Plus, 
  ListOrdered, 
  Sparkles, 
  Building2, 
  CheckCircle2,
  AlertTriangle,
  Clock,
  ArrowRight
} from "lucide-react";
import { useRole } from "@/context/role-context";
import { useLocalStore } from "@/lib/store";
import { FacilitySubmissionsList } from "./facility-submissions-list";
import { FacilityChecklistForm } from "./facility-checklist-form";
import type { ChecklistItem, FacilityModuleType } from "@/lib/types";

export interface SubModuleConfig {
  id: string;
  name: string;
  icon?: React.ElementType;
  description?: string;
  items: ChecklistItem[];
  frequencies?: {
    daily?: ChecklistItem[];
    weekly?: ChecklistItem[];
    monthly?: ChecklistItem[];
    quarterly?: ChecklistItem[];
  };
}

interface FacilityModuleContainerProps {
  moduleType: FacilityModuleType;
  moduleTitle: string;
  moduleDescription: string;
  subModules: SubModuleConfig[];
}

export function FacilityModuleContainer({
  moduleType,
  moduleTitle,
  moduleDescription,
  subModules,
}: FacilityModuleContainerProps) {
  const { currentRole } = useRole();
  const { filteredFacilitySubmissions } = useLocalStore();

  // If technician, default to execution form or their submission history
  // If admin/manager/auditor/executive, default to submissions review & approval console
  const defaultMode = currentRole === "technician" ? "form" : "submissions";
  const [viewMode, setViewMode] = useState<"submissions" | "form" | "grid">(defaultMode);
  const [activeSubModuleId, setActiveSubModuleId] = useState<string>(subModules[0]?.id || "");

  // Update view mode if role changes
  useEffect(() => {
    if (currentRole === "technician") {
      setViewMode("form");
    } else {
      setViewMode("submissions");
    }
  }, [currentRole]);

  // Submissions count for this module
  const moduleSubmissions = filteredFacilitySubmissions.filter((s) => s.module === moduleType);
  const pendingCount = moduleSubmissions.filter((s) => s.status === "pending_review").length;
  const defectCount = moduleSubmissions.filter((s) => s.status === "flagged_defect").length;

  const isReviewer = currentRole === "admin" || currentRole === "fire-safety-manager" || currentRole === "ehs-manager";
  const isTechnician = currentRole === "technician";

  const handleSelectSubModule = (subId: string) => {
    setActiveSubModuleId(subId);
    setViewMode("form");
  };

  return (
    <div className="space-y-6">
      {/* Module Title Header & View Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold font-headline text-foreground">
              {moduleTitle}
            </h2>
            <Badge variant="outline" className="text-xs capitalize font-mono">
              {moduleType}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            {moduleDescription}
          </p>
        </div>

        {/* View Mode Toggle Switcher */}
        <div className="flex items-center gap-2">
          <Tabs value={viewMode} onValueChange={(val) => setViewMode(val as any)}>
            <TabsList className="h-9 p-1 bg-card border">
              <TabsTrigger value="submissions" className="text-xs px-3 py-1 gap-1.5 font-medium">
                <ListOrdered className="h-3.5 w-3.5 text-primary" />
                <span>
                  {isReviewer ? "Submissions & Approvals" : "Logged Submissions"}
                  {pendingCount > 0 && (
                    <span className="ml-1 px-1.5 py-0.2 bg-blue-500/20 text-blue-600 dark:text-blue-400 rounded-full text-[10px] font-mono">
                      {pendingCount}
                    </span>
                  )}
                </span>
              </TabsTrigger>
              <TabsTrigger value="form" className="text-xs px-3 py-1 gap-1.5 font-medium">
                <Plus className="h-3.5 w-3.5 text-emerald-500" />
                <span>
                  {isTechnician ? "Execute Checklist" : "Fill On-Behalf"}
                </span>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Main View Mode Rendering */}
      {viewMode === "submissions" ? (
        <FacilitySubmissionsList
          moduleType={moduleType}
          moduleTitle={moduleTitle}
          subModules={subModules}
          onOpenChecklistForm={(subId) => {
            if (subId) setActiveSubModuleId(subId);
            setViewMode("form");
          }}
        />
      ) : (
        <FacilityChecklistForm
          moduleType={moduleType}
          moduleTitle={moduleTitle}
          subModules={subModules}
          initialSubModuleId={activeSubModuleId}
          onBackToList={() => setViewMode("submissions")}
          onSubmissionSuccess={() => setViewMode("submissions")}
        />
      )}
    </div>
  );
}
