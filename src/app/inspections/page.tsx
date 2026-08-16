"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  PlusCircle, 
  Search, 
  Filter, 
  Eye, 
  FileCheck, 
  Flame, 
  ShieldCheck,
  Calendar,
  Award
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLocalStore } from "@/lib/store";
import { useRole } from "@/context/role-context";
import { InspectionFormModal } from "@/components/inspections/inspection-form-modal";
import { InspectionApprovalModal } from "@/components/inspections/inspection-approval-modal";
import type { Inspection } from "@/lib/types";

import { AppSidebar } from "@/components/layout/sidebar";
import { AppHeader } from "@/components/layout/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { Suspense } from "react";
import { Loader2 } from "lucide-react";

function InspectionsContent() {
  const { filteredInspections, filteredAssets } = useLocalStore();
  const { can, currentRole } = useRole();
  const searchParams = useSearchParams();
  const newForAssetId = searchParams.get("newFor");

  const [formModalOpen, setFormModalOpen] = useState(!!newForAssetId);
  const [selectedInspectionForApproval, setSelectedInspectionForApproval] = useState<Inspection | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const pendingApprovals = filteredInspections.filter(i => i.status === "submitted");
  const approvedInspections = filteredInspections.filter(i => i.status === "approved");

  const passRate = filteredInspections.length > 0 
    ? Math.round((filteredInspections.filter(i => i.result === "pass").length / filteredInspections.length) * 100)
    : 100;

  const displayInspections = filteredInspections.filter(i => 
    i.inspectionNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    i.assetTag.toLowerCase().includes(searchQuery.toLowerCase()) ||
    i.assetName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    i.technicianName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    i.building.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main className="p-3.5 sm:p-4 lg:p-8 space-y-5 sm:space-y-6 lg:space-y-8 min-w-0 w-full max-w-full overflow-x-hidden">
          {/* Top Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-border/60">
            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl font-extrabold font-headline tracking-tight text-white flex items-center gap-3">
                <div className="icon-tile-emerald h-10 w-10">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                Monthly Fire Extinguisher Inspections
              </h1>
              <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
                11-point visual inspection workflow compliant with BIS IS 2190:2010, featuring digital signatures and manager authorization.
              </p>
            </div>

            {can("create:inspection") && (
              <Button 
                size="sm" 
                onClick={() => setFormModalOpen(true)}
                className="h-10 px-4 gap-2 text-xs sm:text-sm bg-primary text-white font-bold rounded-xl shadow-md hover:bg-primary/90"
              >
                <PlusCircle className="h-4 w-4" /> Start Monthly Inspection
              </Button>
            )}
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
            <Card className="p-5 lg:p-6 bg-card/90 border border-border/80 rounded-2xl shadow-md stat-card-glow">
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm text-slate-400 font-bold uppercase tracking-wider">Total Inspections</span>
                <div className="icon-tile-blue h-10 w-10">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
              </div>
              <p className="text-3xl font-extrabold mt-3 text-white font-headline">{filteredInspections.length}</p>
              <span className="text-xs text-slate-400 mt-1 block">Recorded in local ledger</span>
            </Card>

            <Card className="p-5 lg:p-6 bg-card/90 border border-border/80 rounded-2xl shadow-md stat-card-glow">
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm text-slate-400 font-bold uppercase tracking-wider">BIS Pass Rate</span>
                <div className="icon-tile-emerald h-10 w-10">
                  <ShieldCheck className="h-5 w-5" />
                </div>
              </div>
              <p className="text-3xl font-extrabold mt-3 text-emerald-400 font-headline">{passRate}%</p>
              <span className="text-xs text-emerald-400 mt-1 block">Zero critical defects</span>
            </Card>

            <Card className="p-5 lg:p-6 bg-card/90 border border-border/80 rounded-2xl shadow-md stat-card-glow">
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm text-slate-400 font-bold uppercase tracking-wider">Pending Approvals</span>
                <div className="icon-tile-amber h-10 w-10">
                  <Clock className="h-5 w-5" />
                </div>
              </div>
              <p className="text-3xl font-extrabold mt-3 text-amber-400 font-headline">{pendingApprovals.length}</p>
              <span className="text-xs text-amber-300/80 mt-1 block">Awaiting Manager review</span>
            </Card>

            <Card className="p-5 lg:p-6 bg-card/90 border border-border/80 rounded-2xl shadow-md stat-card-glow">
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm text-slate-400 font-bold uppercase tracking-wider">Certified Audits</span>
                <div className="icon-tile-orange h-10 w-10">
                  <Award className="h-5 w-5" />
                </div>
              </div>
              <p className="text-3xl font-extrabold mt-3 text-yellow-400 font-headline">{approvedInspections.length}</p>
              <span className="text-xs text-yellow-300/80 mt-1 block">Certificates issued</span>
            </Card>
          </div>

          {/* Tabs & Search */}
          <Tabs defaultValue="all" className="w-full space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <TabsList className="grid grid-cols-2 w-full sm:w-96 h-10 p-1 bg-white/[0.04] border border-white/[0.08] rounded-2xl backdrop-blur-xl">
                <TabsTrigger value="all" className="text-xs sm:text-sm font-semibold rounded-xl data-[state=active]:bg-white/[0.1] data-[state=active]:text-white">
                  All Inspections ({filteredInspections.length})
                </TabsTrigger>
                <TabsTrigger value="pending" className="text-xs sm:text-sm font-semibold rounded-xl data-[state=active]:bg-white/[0.1] data-[state=active]:text-white relative">
                  Pending Approvals ({pendingApprovals.length})
                  {pendingApprovals.length > 0 && (
                    <span className="ml-2 flex h-2 w-2 rounded-full bg-amber-400 animate-ping" />
                  )}
                </TabsTrigger>
              </TabsList>

              <div className="w-full sm:w-80 relative">
                <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <Input 
                  placeholder="Search inspection #, tag, technician..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-10 text-sm bg-white/[0.03] border-white/[0.08] rounded-xl hover:border-white/20"
                />
              </div>
            </div>

            {/* TAB 1: All Inspections */}
            <TabsContent value="all">
              <div className="apple-card rounded-2xl sm:rounded-3xl overflow-hidden">
                <div className="overflow-x-auto">
                  <Table className="min-w-[700px]">
                    <TableHeader className="bg-white/[0.02]">
                      <TableRow className="border-white/[0.06]">
                        <TableHead className="text-xs font-bold uppercase text-slate-400 py-4 pl-6">Inspection #</TableHead>
                        <TableHead className="text-xs font-bold uppercase text-slate-400">Extinguisher</TableHead>
                        <TableHead className="text-xs font-bold uppercase text-slate-400">Location</TableHead>
                        <TableHead className="text-xs font-bold uppercase text-slate-400">Technician</TableHead>
                        <TableHead className="text-xs font-bold uppercase text-slate-400">Date & Time</TableHead>
                        <TableHead className="text-xs font-bold uppercase text-slate-400">Result</TableHead>
                        <TableHead className="text-xs font-bold uppercase text-slate-400">Status</TableHead>
                        <TableHead className="text-xs font-bold uppercase text-slate-400 text-right pr-6">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {displayInspections.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={8} className="h-36 text-center text-sm text-slate-400">
                            No inspections found matching search criteria.
                          </TableCell>
                        </TableRow>
                      ) : (
                        displayInspections.map((ins) => (
                          <TableRow key={ins.id} className="hover:bg-white/[0.03] border-white/[0.06] transition-colors">
                            <TableCell className="py-4 pl-6">
                              <span className="font-mono text-sm font-bold text-primary">
                                {ins.inspectionNumber}
                              </span>
                            </TableCell>
                            <TableCell>
                              <div>
                                <span className="font-mono text-xs font-bold text-slate-400">[{ins.assetTag}]</span>
                                <p className="text-sm font-semibold text-white">{ins.assetName}</p>
                              </div>
                            </TableCell>
                            <TableCell className="text-sm">
                              <p className="font-medium text-white">{ins.building}</p>
                              <p className="text-xs text-slate-400">{ins.floor} ({ins.zone})</p>
                            </TableCell>
                            <TableCell className="text-sm font-medium text-slate-200">
                              {ins.technicianName}
                            </TableCell>
                            <TableCell className="font-mono text-xs text-slate-400">
                              {ins.completedAt}
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline" className={`text-xs uppercase font-mono px-2.5 py-0.5 ${
                                ins.result === "pass" ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30 font-bold" : "bg-red-500/15 text-red-400 border-red-500/30 font-bold"
                              }`}>
                                {ins.result}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge className={`text-xs uppercase font-semibold px-2.5 py-0.5 ${
                                ins.status === "approved" 
                                  ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" 
                                  : ins.status === "submitted"
                                  ? "bg-amber-500/20 text-amber-300 border-amber-500/40 animate-pulse"
                                  : "bg-muted text-slate-300"
                              }`}>
                                {ins.status}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right pr-6">
                              {ins.status === "submitted" && (can("approve:inspection") || currentRole === "admin") ? (
                                <Button 
                                  size="sm" 
                                  className="h-8 px-3 text-xs gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-xs"
                                  onClick={() => setSelectedInspectionForApproval(ins)}
                                >
                                  <FileCheck className="h-3.5 w-3.5" /> Review & Approve
                                </Button>
                              ) : (
                                <Button 
                                  variant="outline" 
                                  size="sm" 
                                  className="h-8 px-3 text-xs gap-1.5 rounded-xl bg-white/[0.04] border-white/[0.1] hover:border-primary/50 text-slate-200"
                                  onClick={() => setSelectedInspectionForApproval(ins)}
                                >
                                  <Eye className="h-3.5 w-3.5" /> View Sign-off
                                </Button>
                              )}
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </TabsContent>

            {/* TAB 2: Pending Approvals Only */}
            <TabsContent value="pending">
              <div className="apple-card rounded-2xl sm:rounded-3xl overflow-hidden">
                <div className="overflow-x-auto">
                  <Table className="min-w-[700px]">
                    <TableHeader className="bg-white/[0.02]">
                      <TableRow className="border-white/[0.06]">
                        <TableHead className="text-xs font-bold uppercase text-slate-400 py-4 pl-6">Inspection #</TableHead>
                        <TableHead className="text-xs font-bold uppercase text-slate-400">Extinguisher</TableHead>
                        <TableHead className="text-xs font-bold uppercase text-slate-400">Location</TableHead>
                        <TableHead className="text-xs font-bold uppercase text-slate-400">Technician</TableHead>
                        <TableHead className="text-xs font-bold uppercase text-slate-400">Submitted At</TableHead>
                        <TableHead className="text-xs font-bold uppercase text-slate-400">Result</TableHead>
                        <TableHead className="text-xs font-bold uppercase text-slate-400 text-right pr-6">Review Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {pendingApprovals.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={7} className="h-36 text-center text-sm text-slate-400">
                            No inspections currently pending approval. All caught up!
                          </TableCell>
                        </TableRow>
                      ) : (
                        pendingApprovals.map((ins) => (
                          <TableRow key={ins.id} className="hover:bg-white/[0.03] border-white/[0.06] transition-colors">
                            <TableCell className="py-4 pl-6">
                              <span className="font-mono text-sm font-bold text-amber-400">
                                {ins.inspectionNumber}
                              </span>
                            </TableCell>
                            <TableCell>
                              <div>
                                <span className="font-mono text-xs font-bold text-slate-400">[{ins.assetTag}]</span>
                                <p className="text-sm font-semibold text-white">{ins.assetName}</p>
                              </div>
                            </TableCell>
                            <TableCell className="text-sm">
                              <p className="font-medium text-white">{ins.building}</p>
                              <p className="text-xs text-slate-400">{ins.floor}</p>
                            </TableCell>
                            <TableCell className="text-sm font-medium text-slate-200">
                              {ins.technicianName}
                            </TableCell>
                            <TableCell className="font-mono text-xs text-slate-400">
                              {ins.completedAt}
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline" className={`text-xs uppercase font-mono px-2.5 py-0.5 ${
                                ins.result === "pass" ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30 font-bold" : "bg-red-500/15 text-red-400 border-red-500/30 font-bold"
                              }`}>
                                {ins.result}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right pr-6">
                              <Button 
                                size="sm" 
                                className="h-8 px-3 text-xs gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-xs"
                                onClick={() => setSelectedInspectionForApproval(ins)}
                              >
                                <FileCheck className="h-3.5 w-3.5" /> Review & Approve
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          {/* Form Modal */}
          <InspectionFormModal 
            open={formModalOpen} 
            onOpenChange={setFormModalOpen} 
          />

          {/* Approval Modal */}
          <InspectionApprovalModal 
            inspection={selectedInspectionForApproval} 
            open={!!selectedInspectionForApproval} 
            onOpenChange={(open) => !open && setSelectedInspectionForApproval(null)} 
          />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

export default function InspectionsPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}>
      <InspectionsContent />
    </Suspense>
  );
}
