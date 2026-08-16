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
        <main className="p-4 lg:p-6 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-headline tracking-tight text-foreground flex items-center gap-2.5">
            <CheckCircle2 className="h-6 w-6 text-emerald-400" />
            Monthly Fire Extinguisher Inspections
          </h1>
          <p className="text-xs text-muted-foreground">
            11-point visual inspection workflow compliant with BIS IS 2190:2010, featuring digital signatures and manager authorization.
          </p>
        </div>

        {can("create:inspection") && (
          <Button 
            size="sm" 
            onClick={() => setFormModalOpen(true)}
            className="h-9 gap-1.5 text-xs bg-primary text-primary-foreground font-semibold"
          >
            <PlusCircle className="h-4 w-4" /> Start Monthly Inspection
          </Button>
        )}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className="p-4 bg-card/60 backdrop-blur-xs border shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-medium">Total Inspections</span>
            <CheckCircle2 className="h-4 w-4 text-primary" />
          </div>
          <p className="text-2xl font-bold mt-1 text-foreground">{filteredInspections.length}</p>
          <span className="text-[10px] text-muted-foreground">Recorded in local ledger</span>
        </Card>

        <Card className="p-4 bg-card/60 backdrop-blur-xs border shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-medium">BIS Pass Rate</span>
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-bold mt-1 text-emerald-400">{passRate}%</p>
          <span className="text-[10px] text-emerald-500/80 font-medium">Zero critical defects</span>
        </Card>

        <Card className="p-4 bg-card/60 backdrop-blur-xs border shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-medium">Pending Approvals</span>
            <Clock className="h-4 w-4 text-amber-500" />
          </div>
          <p className="text-2xl font-bold mt-1 text-amber-400">{pendingApprovals.length}</p>
          <span className="text-[10px] text-amber-500/80 font-medium">Awaiting Manager review</span>
        </Card>

        <Card className="p-4 bg-card/60 backdrop-blur-xs border shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-medium">Certified Audits</span>
            <Award className="h-4 w-4 text-yellow-500" />
          </div>
          <p className="text-2xl font-bold mt-1 text-yellow-400">{approvedInspections.length}</p>
          <span className="text-[10px] text-yellow-500/80 font-medium">Certificates issued</span>
        </Card>
      </div>

      {/* Tabs & Search */}
      <Tabs defaultValue="all" className="w-full space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <TabsList className="grid grid-cols-2 w-full sm:w-80">
            <TabsTrigger value="all" className="text-xs">
              All Inspections ({filteredInspections.length})
            </TabsTrigger>
            <TabsTrigger value="pending" className="text-xs relative">
              Pending Approvals ({pendingApprovals.length})
              {pendingApprovals.length > 0 && (
                <span className="ml-1.5 flex h-2 w-2 rounded-full bg-amber-500 animate-ping" />
              )}
            </TabsTrigger>
          </TabsList>

          <div className="w-full sm:w-72 relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search inspection #, tag, technician..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 text-xs"
            />
          </div>
        </div>

        {/* TAB 1: All Inspections */}
        <TabsContent value="all">
          <Card className="overflow-hidden border bg-card/60 shadow-xs">
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow>
                  <TableHead className="text-xs font-bold">Inspection #</TableHead>
                  <TableHead className="text-xs font-bold">Extinguisher</TableHead>
                  <TableHead className="text-xs font-bold">Location</TableHead>
                  <TableHead className="text-xs font-bold">Technician</TableHead>
                  <TableHead className="text-xs font-bold">Date & Time</TableHead>
                  <TableHead className="text-xs font-bold">Result</TableHead>
                  <TableHead className="text-xs font-bold">Status</TableHead>
                  <TableHead className="text-xs font-bold text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {displayInspections.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="h-32 text-center text-xs text-muted-foreground">
                      No inspections found matching search criteria.
                    </TableCell>
                  </TableRow>
                ) : (
                  displayInspections.map((ins) => (
                    <TableRow key={ins.id} className="hover:bg-muted/30">
                      <TableCell>
                        <span className="font-mono text-xs font-bold text-primary">
                          {ins.inspectionNumber}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div>
                          <span className="font-mono text-[10px] font-bold text-muted-foreground">[{ins.assetTag}]</span>
                          <p className="text-xs font-semibold text-foreground">{ins.assetName}</p>
                        </div>
                      </TableCell>
                      <TableCell className="text-xs">
                        <p className="font-medium text-foreground">{ins.building}</p>
                        <p className="text-[10px] text-muted-foreground">{ins.floor} ({ins.zone})</p>
                      </TableCell>
                      <TableCell className="text-xs font-medium">
                        {ins.technicianName}
                      </TableCell>
                      <TableCell className="font-mono text-xs text-muted-foreground">
                        {ins.completedAt}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={`text-[10px] uppercase font-mono ${
                          ins.result === "pass" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-red-500/10 text-red-400 border-red-500/20"
                        }`}>
                          {ins.result}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={`text-[10px] uppercase font-medium ${
                          ins.status === "approved" 
                            ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" 
                            : ins.status === "submitted"
                            ? "bg-amber-500/15 text-amber-400 border-amber-500/30 animate-pulse"
                            : "bg-muted text-muted-foreground"
                        }`}>
                          {ins.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        {ins.status === "submitted" && (can("approve:inspection") || currentRole === "admin") ? (
                          <Button 
                            size="sm" 
                            className="h-7 px-2 text-xs gap-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
                            onClick={() => setSelectedInspectionForApproval(ins)}
                          >
                            <FileCheck className="h-3.5 w-3.5" /> Review & Approve
                          </Button>
                        ) : (
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="h-7 px-2 text-xs"
                            onClick={() => setSelectedInspectionForApproval(ins)}
                          >
                            <Eye className="h-3.5 w-3.5 mr-1" /> View Sign-off
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        {/* TAB 2: Pending Approvals Only */}
        <TabsContent value="pending">
          <Card className="overflow-hidden border bg-card/60 shadow-xs">
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow>
                  <TableHead className="text-xs font-bold">Inspection #</TableHead>
                  <TableHead className="text-xs font-bold">Extinguisher</TableHead>
                  <TableHead className="text-xs font-bold">Location</TableHead>
                  <TableHead className="text-xs font-bold">Technician</TableHead>
                  <TableHead className="text-xs font-bold">Submitted At</TableHead>
                  <TableHead className="text-xs font-bold">Result</TableHead>
                  <TableHead className="text-xs font-bold text-right">Approval Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingApprovals.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-32 text-center text-xs text-muted-foreground">
                      🎉 All submitted inspections have been approved! No pending reviews.
                    </TableCell>
                  </TableRow>
                ) : (
                  pendingApprovals.map((ins) => (
                    <TableRow key={ins.id} className="hover:bg-muted/30">
                      <TableCell className="font-mono text-xs font-bold text-primary">
                        {ins.inspectionNumber}
                      </TableCell>
                      <TableCell>
                        <span className="font-mono text-[10px] text-muted-foreground">[{ins.assetTag}]</span>
                        <p className="text-xs font-semibold">{ins.assetName}</p>
                      </TableCell>
                      <TableCell className="text-xs">
                        {ins.building} • {ins.floor}
                      </TableCell>
                      <TableCell className="text-xs font-medium">
                        {ins.technicianName}
                      </TableCell>
                      <TableCell className="font-mono text-xs text-muted-foreground">
                        {ins.submittedAt || ins.completedAt}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-[10px] uppercase text-emerald-400 bg-emerald-500/10">
                          {ins.result}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button 
                          size="sm" 
                          className="h-7 px-3 text-xs gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
                          onClick={() => setSelectedInspectionForApproval(ins)}
                        >
                          <FileCheck className="h-3.5 w-3.5" /> Sign & Authorize
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </Card>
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
