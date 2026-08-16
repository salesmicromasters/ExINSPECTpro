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
  const { filteredFacilitySubmissions, activeJurisdiction } = useLocalStore();

  const defaultMode = currentRole === "technician" ? "form" : "submissions";
  const [viewMode, setViewMode] = useState<"submissions" | "form" | "grid">(defaultMode);
  const [activeSubModuleId, setActiveSubModuleId] = useState<string>(subModules[0]?.id || "");

  useEffect(() => {
    if (currentRole === "technician") {
      setViewMode("form");
    } else {
      setViewMode("submissions");
    }
  }, [currentRole]);

  const moduleSubmissions = filteredFacilitySubmissions.filter((s) => s.module === moduleType);
  const pendingCount = moduleSubmissions.filter((s) => s.status === "pending_review").length;
  const defectCount = moduleSubmissions.filter((s) => s.status === "flagged_defect").length;

  const isReviewer = currentRole === "admin" || currentRole === "fire-safety-manager" || currentRole === "ehs-manager";
  const isTechnician = currentRole === "technician";
  const isAuditor = currentRole === "auditor";
  const isExecutive = currentRole === "executive";
  const canSubmit = isTechnician; // STRICT: Only field technicians can execute on-field checklists

  const handleSelectSubModule = (subId: string) => {
    if (!canSubmit) return;
    setActiveSubModuleId(subId);
    setViewMode("form");
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Module Title Header & View Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-white/[0.08]">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-xl sm:text-2xl font-bold font-headline text-white tracking-tight">
              {moduleTitle}
            </h2>
            <span className="apple-pill bg-blue-500/10 text-blue-400 border-blue-500/25 uppercase font-mono text-[11px] font-bold">
              {moduleType}
            </span>
            <span className="apple-pill bg-emerald-500/10 text-emerald-300 border-emerald-500/30 text-xs font-semibold">
              {activeJurisdiction.flagEmoji} {activeJurisdiction.country} • {activeJurisdiction.ahj.code}
            </span>
            {(isAuditor || isExecutive) && (
              <span className="apple-pill bg-amber-500/10 text-amber-300 border-amber-500/30 text-xs font-semibold">
                🔒 Read-Only {isAuditor ? "Auditor" : "Executive"} Mode
              </span>
            )}
          </div>
          <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
            {moduleDescription}
          </p>
        </div>

        {/* View Mode Toggle Switcher - Only shows execution tab for technicians */}
        <div className="flex items-center gap-2">
          {canSubmit ? (
            <Tabs value={viewMode} onValueChange={(val) => setViewMode(val as any)}>
              <TabsList className="h-10 p-1 bg-white/[0.04] border border-white/[0.08] rounded-2xl shadow-xs backdrop-blur-xl">
                <TabsTrigger value="submissions" className="text-xs sm:text-sm px-3.5 py-1.5 gap-2 font-medium rounded-xl data-[state=active]:bg-white/[0.1] data-[state=active]:text-white data-[state=active]:shadow-xs">
                  <ListOrdered className="h-4 w-4 text-blue-400" />
                  <span>
                    Logged Submissions
                    {pendingCount > 0 && (
                      <span className="ml-1.5 px-2 py-0.5 bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded-full text-xs font-mono font-bold">
                        {pendingCount}
                      </span>
                    )}
                  </span>
                </TabsTrigger>
                <TabsTrigger value="form" className="text-xs sm:text-sm px-3.5 py-1.5 gap-2 font-medium rounded-xl data-[state=active]:bg-white/[0.1] data-[state=active]:text-white data-[state=active]:shadow-xs">
                  <Plus className="h-4 w-4 text-emerald-400" />
                  <span>Execute Checklist</span>
                </TabsTrigger>
              </TabsList>
            </Tabs>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 font-mono hidden sm:inline">
                {isReviewer ? "Supervisory Verification Console" : "Tamper-Evident Audit Log"}
              </span>
              {pendingCount > 0 && isReviewer && (
                <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/40 text-xs font-mono">
                  {pendingCount} Awaiting Review
                </Badge>
              )}
            </div>
          )}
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

