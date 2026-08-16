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
  const [searchQuery, setSearchQuery] = useState<string>("" );
  const [activeSubmission, setActiveSubmission] = useState<FacilityChecklistSubmission | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState<boolean>(false);

  // Filter submissions for this specific module
  const moduleSubmissions = useMemo(() => {
    return filteredFacilitySubmissions.filter((sub) => sub.module === moduleType);
  }, [filteredFacilitySubmissions, moduleType]);

  // Apply search and dropdown filters
  const filteredList = useMemo(() => {
    return moduleSubmissions.filter((sub) => {
      if (statusFilter !== "all" && sub.status !== statusFilter) return false;
      if (selectedSubModule !== "all" && sub.subModuleId !== selectedSubModule) return false;
      if (selectedFrequency !== "all" && sub.frequency !== selectedFrequency) return false;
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
          <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 gap-1.5 text-xs font-semibold px-2.5 py-0.5">
            <CheckCircle2 className="h-3.5 w-3.5" /> Approved
          </Badge>
        );
      case "flagged_defect":
        return (
          <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/30 gap-1.5 text-xs font-semibold px-2.5 py-0.5">
            <AlertTriangle className="h-3.5 w-3.5" /> Defect Logged
          </Badge>
        );
      case "rejected":
        return (
          <Badge className="bg-destructive/15 text-destructive border-destructive/30 gap-1.5 text-xs font-semibold px-2.5 py-0.5">
            <XCircle className="h-3.5 w-3.5" /> Rejected
          </Badge>
        );
      case "pending_review":
      default:
        return (
          <Badge className="bg-blue-500/15 text-blue-400 border-blue-500/30 gap-1.5 text-xs font-semibold px-2.5 py-0.5 animate-pulse">
            <Clock className="h-3.5 w-3.5" /> Pending Review
          </Badge>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Role Context Notification Bar */}
      <div className="apple-card p-5 sm:p-6 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <div className="icon-tile-blue h-11 w-11 shrink-0">
            {isReviewer ? <ShieldCheck className="h-5 w-5" /> : <FileCheck2 className="h-5 w-5" />}
          </div>
          <div>
            <p className="text-sm font-bold text-white font-headline">
              {isReviewer 
                ? `Verification & Approval Console (${currentRole === "admin" ? "System Admin" : currentRole === "fire-safety-manager" ? "Fire Safety Manager" : "EHS Manager"})`
                : isAuditor
                ? "Independent Regulatory Audit Console (Read-Only Verification)"
                : currentRole === "executive"
                ? "Executive Operations & Risk Overview"
                : "Technician Field Log & History"}
            </p>
            <p className="text-xs text-slate-300 mt-0.5 max-w-2xl leading-relaxed">
              {isReviewer
                ? "You are monitoring checklists submitted by on-field technicians. Review telemetry data, verify readings, and authorize digital signature."
                : isAuditor
                ? "Inspecting timestamps, cryptographic signatures, and statutory compliance conformity logs."
                : "Recent checklist executions logged for this facility section."}
            </p>
          </div>
        </div>

        {onOpenChecklistForm && (
          <Button 
            size="sm" 
            onClick={() => onOpenChecklistForm()} 
            className="gap-2 shrink-0 text-xs sm:text-sm font-bold h-10 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-md shadow-blue-500/20"
          >
            <Plus className="h-4 w-4" />
            {isTechnician ? "Execute New Checklist" : "Fill Checklist On-Behalf"}
          </Button>
        )}
      </div>

      {/* KPI Overview Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="stat-card-glow p-6 rounded-3xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Submissions</span>
            <div className="icon-tile-blue h-10 w-10">
              <FileSpreadsheet className="h-5 w-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold font-headline text-white mt-3 tabular-nums">{totalCount}</p>
          <span className="text-xs text-slate-400 mt-1 block">Logged by field operators</span>
        </div>

        <div className="stat-card-glow p-6 rounded-3xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Awaiting Review</span>
            <div className="icon-tile-amber h-10 w-10">
              <Clock className="h-5 w-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold font-headline text-amber-400 mt-3 tabular-nums">{pendingCount}</p>
          <span className="text-xs text-amber-300/80 mt-1 block">Requires managerial sign-off</span>
        </div>

        <div className="stat-card-glow p-6 rounded-3xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Approved & Active</span>
            <div className="icon-tile-emerald h-10 w-10">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold font-headline text-emerald-400 mt-3 tabular-nums">{approvedCount}</p>
          <span className="text-xs text-emerald-400 mt-1 block font-medium">{passRate}% pass rate</span>
        </div>

        <div className="stat-card-glow p-6 rounded-3xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Defects Logged</span>
            <div className="icon-tile-orange h-10 w-10">
              <AlertTriangle className="h-5 w-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold font-headline text-orange-400 mt-3 tabular-nums">{defectCount}</p>
          <span className="text-xs text-orange-300/80 mt-1 block">Work orders or re-checks</span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="apple-card rounded-3xl overflow-hidden">
        <div className="p-5 sm:p-6 pb-4 border-b border-white/[0.08]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Filter className="h-5 w-5 text-primary" />
              <h3 className="text-base font-bold text-white font-headline">
                {moduleTitle} Submissions Ledger ({filteredList.length})
              </h3>
            </div>

            {/* Quick Status Tabs */}
            <Tabs value={statusFilter} onValueChange={setStatusFilter} className="w-full md:w-auto">
              <TabsList className="grid grid-cols-4 w-full md:w-auto h-9 p-1 bg-white/[0.04] border border-white/[0.08] rounded-xl">
                <TabsTrigger value="all" className="text-xs font-semibold py-1 rounded-lg">All ({totalCount})</TabsTrigger>
                <TabsTrigger value="pending_review" className="text-xs font-semibold py-1 rounded-lg">Pending ({pendingCount})</TabsTrigger>
                <TabsTrigger value="approved" className="text-xs font-semibold py-1 rounded-lg">Approved ({approvedCount})</TabsTrigger>
                <TabsTrigger value="flagged_defect" className="text-xs font-semibold py-1 rounded-lg">Defects ({defectCount})</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          {/* Submodule, Frequency, and Search Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="relative">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search by ID, technician, or building..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-10 text-sm bg-white/[0.03] border-white/[0.08] rounded-xl hover:border-white/20"
              />
            </div>

            {subModules.length > 0 && (
              <Select value={selectedSubModule} onValueChange={setSelectedSubModule}>
                <SelectTrigger className="h-10 text-sm bg-white/[0.03] border-white/[0.08] rounded-xl hover:border-white/20">
                  <SelectValue placeholder="All Sub-Modules" />
                </SelectTrigger>
                <SelectContent className="text-sm bg-[#0B0E17] border-white/[0.1]">
                  <SelectItem value="all">All Sub-Modules</SelectItem>
                  {subModules.map((sm) => (
                    <SelectItem key={sm.id} value={sm.id}>{sm.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}

            <Select value={selectedFrequency} onValueChange={setSelectedFrequency}>
              <SelectTrigger className="h-10 text-sm bg-white/[0.03] border-white/[0.08] rounded-xl hover:border-white/20">
                <SelectValue placeholder="All Frequencies" />
              </SelectTrigger>
              <SelectContent className="text-sm bg-[#0B0E17] border-white/[0.1]">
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
            <div className="p-12 text-center border rounded-3xl border-dashed border-white/[0.08] bg-white/[0.02]">
              <FileSpreadsheet className="h-10 w-10 text-slate-500 mx-auto mb-3 opacity-60" />
              <p className="text-sm font-semibold text-white">No submissions found</p>
              <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                {searchQuery || statusFilter !== "all" || selectedSubModule !== "all"
                  ? "Try resetting your filters or search term to see more submissions."
                  : "No technician has submitted a checklist for this module yet. Switch to the execution form to log one."}
              </p>
              {onOpenChecklistForm && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => onOpenChecklistForm()} 
                  className="mt-4 text-xs sm:text-sm font-semibold gap-2 h-9 rounded-xl bg-white/[0.04] border-white/[0.1]"
                >
                  <Plus className="h-4 w-4 text-primary" />
                  Log New Submission
                </Button>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredList.map((sub) => (
                <div
                  key={sub.id}
                  onClick={() => handleOpenDetail(sub)}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-5 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 transition-all cursor-pointer gap-4 shadow-xs"
                >
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-sm font-mono font-bold text-primary">
                        {sub.submissionNumber}
                      </span>
                      <span className="text-sm font-bold text-white font-headline">
                        {sub.subModuleName}
                      </span>
                      <span className="apple-pill text-slate-300 text-xs capitalize font-mono">
                        {sub.frequency}
                      </span>
                      {getStatusBadge(sub.status)}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <Building2 className="h-3.5 w-3.5 text-slate-400" />
                        {sub.building} {sub.locationArea ? `• ${sub.locationArea}` : ""}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5 text-slate-400" />
                        {sub.submittedBy} ({sub.submittedByRole})
                      </span>
                      <span className="flex items-center gap-1.5 font-mono">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" />
                        {sub.submittedAt}
                      </span>
                    </div>

                    {sub.reviewNotes && (
                      <div className="mt-1 text-xs text-slate-300 bg-white/[0.03] border border-white/[0.06] p-2 rounded-xl">
                        <strong className="text-white">Review Note:</strong> {sub.reviewNotes}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="text-xs font-semibold gap-1.5 h-8 px-3 rounded-xl bg-white/[0.04] border-white/[0.1] hover:border-primary/50 text-slate-200"
                    >
                      <Eye className="h-3.5 w-3.5 text-primary" />
                      {isReviewer ? "Review & Authorize" : "View Record"}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Submission Detail & Review Authorization Modal */}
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
