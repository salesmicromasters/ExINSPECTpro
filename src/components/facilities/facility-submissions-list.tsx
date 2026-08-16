"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  XCircle, 
  Search, 
  Eye, 
  Plus, 
  Filter, 
  Building2, 
  Calendar, 
  User, 
  ShieldCheck, 
  FileCheck2,
  FileSpreadsheet,
  TrendingUp,
  Sparkles,
  ArrowRight
} from "lucide-react";
import { useLocalStore } from "@/lib/store";
import { useRole } from "@/context/role-context";
import { SubmissionDetailModal } from "./submission-detail-modal";
import type { FacilityChecklistSubmission, FacilityModuleType, SubmissionStatus } from "@/lib/types";

interface FacilitySubmissionsListProps {
  moduleType: FacilityModuleType;
  moduleTitle: string;
  subModules?: { id: string; name: string }[];
  onOpenChecklistForm?: (subModuleId?: string) => void;
}

export function FacilitySubmissionsList({
  moduleType,
  moduleTitle,
  subModules = [],
  onOpenChecklistForm,
}: FacilitySubmissionsListProps) {
  const { filteredFacilitySubmissions, reviewFacilityChecklist } = useLocalStore();
  const { currentRole, currentUser } = useRole();

  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedSubModule, setSelectedSubModule] = useState<string>("all");
  const [selectedFrequency, setSelectedFrequency] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeSubmission, setActiveSubmission] = useState<FacilityChecklistSubmission | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState<boolean>(false);

  // Filter submissions for this specific module
  const moduleSubmissions = useMemo(() => {
    return filteredFacilitySubmissions.filter((sub) => sub.module === moduleType);
  }, [filteredFacilitySubmissions, moduleType]);

  // Apply search and dropdown filters
  const filteredList = useMemo(() => {
    return moduleSubmissions.filter((sub) => {
      // Status filter
      if (statusFilter !== "all" && sub.status !== statusFilter) return false;
      // Submodule filter
      if (selectedSubModule !== "all" && sub.subModuleId !== selectedSubModule) return false;
      // Frequency filter
      if (selectedFrequency !== "all" && sub.frequency !== selectedFrequency) return false;
      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = sub.subModuleName.toLowerCase().includes(query);
        const matchesNumber = sub.submissionNumber.toLowerCase().includes(query);
        const matchesUser = sub.submittedBy.toLowerCase().includes(query);
        const matchesBuilding = sub.building.toLowerCase().includes(query);
        if (!matchesName && !matchesNumber && !matchesUser && !matchesBuilding) return false;
      }
      return true;
    });
  }, [moduleSubmissions, statusFilter, selectedSubModule, selectedFrequency, searchQuery]);

  // Statistics
  const totalCount = moduleSubmissions.length;
  const pendingCount = moduleSubmissions.filter((s) => s.status === "pending_review").length;
  const approvedCount = moduleSubmissions.filter((s) => s.status === "approved").length;
  const defectCount = moduleSubmissions.filter((s) => s.status === "flagged_defect").length;
  const passRate = totalCount > 0 ? Math.round((approvedCount / totalCount) * 100) : 100;

  const isReviewer = currentRole === "admin" || currentRole === "fire-safety-manager" || currentRole === "ehs-manager";
  const isTechnician = currentRole === "technician";
  const isAuditor = currentRole === "auditor";

  const handleOpenDetail = (sub: FacilityChecklistSubmission) => {
    setActiveSubmission(sub);
    setIsDetailOpen(true);
  };

  const getStatusBadge = (status: SubmissionStatus) => {
    switch (status) {
      case "approved":
        return (
          <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30 gap-1 text-[11px] font-semibold">
            <CheckCircle2 className="h-3 w-3" /> Approved
          </Badge>
        );
      case "flagged_defect":
        return (
          <Badge className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30 gap-1 text-[11px] font-semibold">
            <AlertTriangle className="h-3 w-3" /> Defect Logged
          </Badge>
        );
      case "rejected":
        return (
          <Badge className="bg-destructive/10 text-destructive border-destructive/30 gap-1 text-[11px] font-semibold">
            <XCircle className="h-3 w-3" /> Rejected
          </Badge>
        );
      case "pending_review":
      default:
        return (
          <Badge className="bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30 gap-1 text-[11px] font-semibold">
            <Clock className="h-3 w-3" /> Pending Review
          </Badge>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Role Context Notification Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-lg border bg-card/60 shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-md bg-primary/10 flex items-center justify-center text-primary">
            {isReviewer ? <ShieldCheck className="h-5 w-5" /> : <FileCheck2 className="h-5 w-5" />}
          </div>
          <div>
            <p className="text-xs font-semibold text-foreground">
              {isReviewer 
                ? `Verification & Approval Console (${currentRole === "admin" ? "System Admin" : currentRole === "fire-safety-manager" ? "Fire Safety Manager" : "EHS Manager"})`
                : isAuditor
                ? "Independent Regulatory Audit Console (Read-Only Verification)"
                : currentRole === "executive"
                ? "Executive Operations & Risk Overview"
                : "Technician Field Log & History"}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {isReviewer
                ? "You are monitoring checklists submitted by on-field technicians. Review data, verify readings, and sign off."
                : isAuditor
                ? "Inspecting timestamps, signatures, and compliance conformity logs."
                : "Recent checklist executions logged for this facility section."}
            </p>
          </div>
        </div>

        {onOpenChecklistForm && (
          <Button 
            size="sm" 
            onClick={() => onOpenChecklistForm()} 
            className="gap-1.5 shrink-0 text-xs shadow-sm"
          >
            <Plus className="h-3.5 w-3.5" />
            {isTechnician ? "Execute New Checklist" : "Fill Checklist On-Behalf"}
          </Button>
        )}
      </div>

      {/* KPI Overview Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <Card className="p-4 bg-card hover:border-primary/40 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">Total Submissions</span>
            <FileSpreadsheet className="h-4 w-4 text-primary" />
          </div>
          <p className="text-2xl font-bold font-mono text-foreground mt-2">{totalCount}</p>
          <span className="text-[11px] text-muted-foreground mt-0.5 block">Logged by field operators</span>
        </Card>

        <Card className="p-4 bg-card hover:border-blue-500/40 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">Awaiting Review</span>
            <Clock className="h-4 w-4 text-blue-500" />
          </div>
          <p className="text-2xl font-bold font-mono text-blue-600 dark:text-blue-400 mt-2">{pendingCount}</p>
          <span className="text-[11px] text-muted-foreground mt-0.5 block">Requires managerial sign-off</span>
        </Card>

        <Card className="p-4 bg-card hover:border-emerald-500/40 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">Approved & Active</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-2">{approvedCount}</p>
          <span className="text-[11px] text-muted-foreground mt-0.5 block">{passRate}% pass rate</span>
        </Card>

        <Card className="p-4 bg-card hover:border-amber-500/40 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">Defects / Action Needed</span>
            <AlertTriangle className="h-4 w-4 text-amber-500" />
          </div>
          <p className="text-2xl font-bold font-mono text-amber-600 dark:text-amber-400 mt-2">{defectCount}</p>
          <span className="text-[11px] text-muted-foreground mt-0.5 block">Work orders or re-checks</span>
        </Card>
      </div>

      {/* Filter and Search Bar */}
      <Card>
        <CardHeader className="p-4 pb-3 border-b">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <CardTitle className="text-sm font-semibold">
                {moduleTitle} Checklist Submissions ({filteredList.length})
              </CardTitle>
            </div>

            {/* Quick Status Tabs */}
            <Tabs value={statusFilter} onValueChange={setStatusFilter} className="w-full md:w-auto">
              <TabsList className="grid grid-cols-4 w-full md:w-auto h-8 text-xs">
                <TabsTrigger value="all" className="text-xs py-1">All ({totalCount})</TabsTrigger>
                <TabsTrigger value="pending_review" className="text-xs py-1">Pending ({pendingCount})</TabsTrigger>
                <TabsTrigger value="approved" className="text-xs py-1">Approved ({approvedCount})</TabsTrigger>
                <TabsTrigger value="flagged_defect" className="text-xs py-1">Defects ({defectCount})</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardHeader>

        <CardContent className="p-4 space-y-4">
          {/* Submodule, Frequency, and Search Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                placeholder="Search by ID, technician, or building..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 h-8 text-xs"
              />
            </div>

            {subModules.length > 0 && (
              <Select value={selectedSubModule} onValueChange={setSelectedSubModule}>
                <SelectTrigger className="h-8 text-xs">
                  <SelectValue placeholder="All Sub-Modules" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sub-Modules</SelectItem>
                  {subModules.map((sm) => (
                    <SelectItem key={sm.id} value={sm.id}>{sm.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}

            <Select value={selectedFrequency} onValueChange={setSelectedFrequency}>
              <SelectTrigger className="h-8 text-xs">
                <SelectValue placeholder="All Frequencies" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Frequencies</SelectItem>
                <SelectItem value="daily">Daily Checks</SelectItem>
                <SelectItem value="weekly">Weekly Audits</SelectItem>
                <SelectItem value="monthly">Monthly Logs</SelectItem>
                <SelectItem value="quarterly">Quarterly Inspections</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Submissions List / Grid */}
          {filteredList.length === 0 ? (
            <div className="p-12 text-center border rounded-lg border-dashed bg-muted/20">
              <FileSpreadsheet className="h-8 w-8 text-muted-foreground mx-auto mb-2 opacity-50" />
              <p className="text-xs font-semibold text-foreground">No submissions found</p>
              <p className="text-[11px] text-muted-foreground mt-1 max-w-sm mx-auto">
                {searchQuery || statusFilter !== "all" || selectedSubModule !== "all"
                  ? "Try resetting your filters or search term to see more submissions."
                  : "No technician has submitted a checklist for this module yet. Switch to the execution form to log one."}
              </p>
              {onOpenChecklistForm && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => onOpenChecklistForm()} 
                  className="mt-3 text-xs gap-1.5"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Log New Submission
                </Button>
              )}
            </div>
          ) : (
            <div className="space-y-2.5">
              {filteredList.map((sub) => (
                <div
                  key={sub.id}
                  onClick={() => handleOpenDetail(sub)}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-lg border bg-card hover:bg-muted/30 hover:border-primary/40 transition-all cursor-pointer gap-3"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono font-bold text-primary">
                        {sub.submissionNumber}
                      </span>
                      <span className="text-xs font-semibold text-foreground">
                        {sub.subModuleName}
                      </span>
                      <Badge variant="outline" className="text-[10px] capitalize font-mono">
                        {sub.frequency}
                      </Badge>
                      {getStatusBadge(sub.status)}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Building2 className="h-3 w-3" />
                        {sub.building} {sub.locationArea ? `• ${sub.locationArea}` : ""}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {sub.submittedBy}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {sub.submittedAt}
                      </span>
                    </div>

                    {sub.summary.defectSummary && (
                      <p className="text-[11px] text-amber-600 dark:text-amber-400 font-medium">
                        ⚠️ Defect: {sub.summary.defectSummary}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0">
                    <div className="text-right">
                      <span className="text-xs font-mono font-bold text-foreground block">
                        {sub.summary.passedItems}/{sub.summary.totalItems} Passed
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        {sub.items.length} items checked
                      </span>
                    </div>

                    <Button variant="ghost" size="sm" className="gap-1 text-xs hover:text-primary">
                      <Eye className="h-3.5 w-3.5" />
                      <span>Inspect</span>
                      <ArrowRight className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Detail Inspection Modal */}
      <SubmissionDetailModal
        submission={activeSubmission}
        isOpen={isDetailOpen}
        onClose={() => {
          setIsDetailOpen(false);
          setActiveSubmission(null);
        }}
      />
    </div>
  );
}
