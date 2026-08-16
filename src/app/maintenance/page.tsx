"use client";

import { useState } from "react";
import { 
  Wrench, 
  PlusCircle, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Building2, 
  IndianRupee, 
  ShieldCheck, 
  Search, 
  ArrowRight,
  Eye,
  FileCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useLocalStore } from "@/lib/store";
import { useRole } from "@/context/role-context";
import { useToast } from "@/hooks/use-toast";
import type { MaintenanceRecord, MaintenanceStage } from "@/lib/types";

import { AppSidebar } from "@/components/layout/sidebar";
import { AppHeader } from "@/components/layout/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";

const STAGES: { stage: MaintenanceStage; label: string; color: string }[] = [
  { stage: "requested", label: "Requested", color: "bg-slate-500/15 text-slate-300" },
  { stage: "assigned", label: "Vendor Assigned", color: "bg-blue-500/15 text-blue-400" },
  { stage: "in_progress", label: "In Progress", color: "bg-amber-500/15 text-amber-400" },
  { stage: "completed", label: "Completed", color: "bg-purple-500/15 text-purple-400" },
  { stage: "approved", label: "Approved", color: "bg-emerald-500/15 text-emerald-400" },
  { stage: "closed", label: "Closed & Certified", color: "bg-green-600/20 text-green-400" },
];

export default function MaintenancePage() {
  const { filteredMaintenance, filteredAssets, addMaintenance, updateMaintenanceStage } = useLocalStore();
  const { can, currentUser, currentRole } = useRole();
  const { toast } = useToast();

  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [selectedWO, setSelectedWO] = useState<MaintenanceRecord | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // New Work Order Form State
  const [selectedAssetId, setSelectedAssetId] = useState<string>(filteredAssets[0]?.id || "");
  const [serviceType, setServiceType] = useState<MaintenanceRecord["serviceType"]>("annual_maintenance");
  const [vendorName, setVendorName] = useState("Ceasefire Services & Engineering");
  const [vendorContact, setVendorContact] = useState("+91 98450 11223 (support@ceasefire.in)");
  const [technicianAssigned, setTechnicianAssigned] = useState("Kenji Tanaka");
  const [serviceCost, setServiceCost] = useState("1850");
  const [findings, setFindings] = useState("Annual scheduled overhaul and pressure discharge check.");

  const totalMaintenanceCost = filteredMaintenance.reduce((sum, m) => sum + (m.serviceCost || 0), 0);

  const handleCreateWO = () => {
    const asset = filteredAssets.find(a => a.id === selectedAssetId) || filteredAssets[0];
    if (!asset) return;

    const nextDue = new Date();
    nextDue.setFullYear(nextDue.getFullYear() + 1);

    const newRecord = addMaintenance({
      assetId: asset.id,
      assetTag: asset.assetTag,
      assetName: asset.name,
      site: asset.location.siteId,
      serviceType,
      workflowStage: "requested",
      vendorName,
      vendorContact,
      technicianAssigned,
      serviceCost: parseFloat(serviceCost) || 0,
      requestedDate: new Date().toISOString().split("T")[0],
      scheduledDate: new Date().toISOString().split("T")[0],
      nextServiceDueDate: nextDue.toISOString().split("T")[0],
      findings,
      actionsTaken: "Scheduled for vendor overhaul.",
      partsReplaced: ["O-Ring Seal", "Tamper Lock Pin"],
      beforePhotos: [],
      afterPhotos: []
    }, currentUser.name, currentRole);

    toast({
      title: "Work Order Created",
      description: `Work Order ${newRecord.workOrderNumber} created for ${asset.assetTag}.`,
    });

    setCreateModalOpen(false);
  };

  const handleAdvanceStage = (record: MaintenanceRecord, nextStage: MaintenanceStage) => {
    updateMaintenanceStage(record.id, nextStage, {}, currentUser.name, currentRole);
    toast({
      title: "Workflow Stage Updated",
      description: `Work Order ${record.workOrderNumber} advanced to ${nextStage.toUpperCase().replace("_", " ")}.`,
    });
    if (selectedWO?.id === record.id) {
      setSelectedWO({ ...record, workflowStage: nextStage });
    }
  };

  const displayList = filteredMaintenance.filter(m => 
    m.workOrderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.assetTag.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.vendorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.technicianAssigned.toLowerCase().includes(searchQuery.toLowerCase())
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
            <Wrench className="h-6 w-6 text-amber-400" />
            Maintenance & AMC Work Orders
          </h1>
          <p className="text-xs text-muted-foreground">
            Complete 6-stage lifecycle tracking: Request ➔ Vendor Assignment ➔ Execution ➔ Manager Approval ➔ Closure.
          </p>
        </div>

        {can("create:maintenance") && (
          <Button 
            size="sm" 
            onClick={() => setCreateModalOpen(true)}
            className="h-9 gap-1.5 text-xs bg-primary text-primary-foreground font-semibold"
          >
            <PlusCircle className="h-4 w-4" /> Create Work Order
          </Button>
        )}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className="p-4 bg-card/60 backdrop-blur-xs border shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-medium">Active Work Orders</span>
            <Wrench className="h-4 w-4 text-primary" />
          </div>
          <p className="text-2xl font-bold mt-1 text-foreground">{filteredMaintenance.length}</p>
          <span className="text-[10px] text-muted-foreground">AMC & emergency services</span>
        </Card>

        <Card className="p-4 bg-card/60 backdrop-blur-xs border shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-medium">In Progress</span>
            <Clock className="h-4 w-4 text-amber-500" />
          </div>
          <p className="text-2xl font-bold mt-1 text-amber-400">
            {filteredMaintenance.filter(m => m.workflowStage === "in_progress" || m.workflowStage === "assigned").length}
          </p>
          <span className="text-[10px] text-amber-500/80 font-medium">Under active overhaul</span>
        </Card>

        <Card className="p-4 bg-card/60 backdrop-blur-xs border shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-medium">Completed & Closed</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-bold mt-1 text-emerald-400">
            {filteredMaintenance.filter(m => m.workflowStage === "closed" || m.workflowStage === "approved").length}
          </p>
          <span className="text-[10px] text-emerald-500/80 font-medium">100% sign-off issued</span>
        </Card>

        <Card className="p-4 bg-card/60 backdrop-blur-xs border shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-medium">Total Service Spend</span>
            <IndianRupee className="h-4 w-4 text-green-400" />
          </div>
          <p className="text-2xl font-bold mt-1 text-green-400">
            ₹{totalMaintenanceCost.toLocaleString("en-IN")}
          </p>
          <span className="text-[10px] text-muted-foreground font-mono">AMC vendor tracking</span>
        </Card>
      </div>

      {/* Work Orders Table */}
      <Card className="overflow-hidden border bg-card/60 shadow-xs">
        <CardHeader className="p-4 border-b">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <CardTitle className="text-sm">Maintenance Order Registry</CardTitle>
              <CardDescription className="text-xs">Filter by vendor, technician, or work order ID.</CardDescription>
            </div>
            <div className="w-full sm:w-72 relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search WO #, asset, vendor..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-8 text-xs"
              />
            </div>
          </div>
        </CardHeader>

        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="text-xs font-bold">Work Order #</TableHead>
              <TableHead className="text-xs font-bold">Extinguisher</TableHead>
              <TableHead className="text-xs font-bold">Service Type</TableHead>
              <TableHead className="text-xs font-bold">Assigned Vendor & Tech</TableHead>
              <TableHead className="text-xs font-bold">Cost (INR)</TableHead>
              <TableHead className="text-xs font-bold">Workflow Stage</TableHead>
              <TableHead className="text-xs font-bold text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayList.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-32 text-center text-xs text-muted-foreground">
                  No maintenance work orders found.
                </TableCell>
              </TableRow>
            ) : (
              displayList.map((wo) => {
                const stageConfig = STAGES.find(s => s.stage === wo.workflowStage) || STAGES[0];
                return (
                  <TableRow key={wo.id} className="hover:bg-muted/30">
                    <TableCell>
                      <span className="font-mono text-xs font-bold text-primary">{wo.workOrderNumber}</span>
                    </TableCell>
                    <TableCell>
                      <div>
                        <span className="font-mono text-[10px] text-muted-foreground">[{wo.assetTag}]</span>
                        <p className="text-xs font-semibold">{wo.assetName}</p>
                      </div>
                    </TableCell>
                    <TableCell className="capitalize text-xs">
                      {wo.serviceType.replace("_", " ")}
                    </TableCell>
                    <TableCell className="text-xs">
                      <p className="font-medium text-foreground">{wo.vendorName}</p>
                      <p className="text-[10px] text-muted-foreground">Tech: {wo.technicianAssigned}</p>
                    </TableCell>
                    <TableCell className="font-mono text-xs font-bold text-green-400">
                      ₹{wo.serviceCost.toLocaleString("en-IN")}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`text-[10px] uppercase font-bold ${stageConfig.color}`}>
                        {stageConfig.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="h-7 px-2 text-xs gap-1"
                        onClick={() => setSelectedWO(wo)}
                      >
                        <Eye className="h-3.5 w-3.5" /> View Stepper
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </Card>

      {/* 6-Stage Workflow Modal Detail */}
      {selectedWO && (
        <Dialog open={!!selectedWO} onOpenChange={(open) => !open && setSelectedWO(null)}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-6 bg-card">
            <DialogHeader className="border-b pb-3">
              <div className="flex items-center justify-between">
                <DialogTitle className="flex items-center gap-2 text-lg font-bold">
                  <Wrench className="h-5 w-5 text-amber-400" />
                  Work Order {selectedWO.workOrderNumber} Lifecycle
                </DialogTitle>
                <Badge variant="outline" className="font-mono text-xs text-primary bg-primary/10">
                  {selectedWO.assetTag}
                </Badge>
              </div>
              <DialogDescription className="text-xs">
                6-stage enterprise service workflow with cost authorization, vendor details, and closure sign-offs.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-5 pt-2">
              {/* Stepper Progress Visualizer */}
              <div className="rounded-xl border p-4 bg-muted/20">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-3">
                  Workflow Execution Progression
                </h4>
                <div className="grid grid-cols-6 gap-1 text-center">
                  {STAGES.map((s, idx) => {
                    const currentIndex = STAGES.findIndex(st => st.stage === selectedWO.workflowStage);
                    const isDone = idx <= currentIndex;
                    const isCurrent = idx === currentIndex;

                    return (
                      <div key={s.stage} className="space-y-1">
                        <div className={`h-2 rounded-full transition-all ${
                          isCurrent 
                            ? "bg-primary animate-pulse" 
                            : isDone 
                            ? "bg-emerald-500" 
                            : "bg-muted"
                        }`} />
                        <span className={`text-[10px] block font-mono leading-tight ${
                          isDone ? "text-foreground font-bold" : "text-muted-foreground"
                        }`}>
                          {s.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Order Info Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-lg border bg-muted/20">
                  <span className="text-[10px] text-muted-foreground uppercase font-bold">Service Type</span>
                  <p className="font-semibold text-sm capitalize mt-0.5">{selectedWO.serviceType.replace("_", " ")}</p>
                </div>
                <div className="p-3 rounded-lg border bg-muted/20">
                  <span className="text-[10px] text-muted-foreground uppercase font-bold">Authorized Cost</span>
                  <p className="font-semibold text-sm text-green-400 mt-0.5 font-mono">₹{selectedWO.serviceCost.toLocaleString("en-IN")}</p>
                </div>
                <div className="p-3 rounded-lg border bg-muted/20">
                  <span className="text-[10px] text-muted-foreground uppercase font-bold">Assigned Vendor</span>
                  <p className="font-semibold text-sm mt-0.5 truncate">{selectedWO.vendorName}</p>
                </div>
              </div>

              {/* Findings & Parts */}
              <div className="rounded-lg border p-3 bg-muted/10 space-y-2 text-xs">
                <div>
                  <span className="text-[10px] text-muted-foreground font-bold uppercase">Technician Findings:</span>
                  <p className="text-foreground mt-0.5">{selectedWO.findings || "Routine annual service inspection."}</p>
                </div>
                <div>
                  <span className="text-[10px] text-muted-foreground font-bold uppercase">Parts Replaced / Overhauled:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {selectedWO.partsReplaced?.map((part, i) => (
                      <Badge key={i} variant="secondary" className="text-[10px] font-mono">{part}</Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Advance Workflow Action Buttons */}
              <div className="border-t pt-4 flex items-center justify-between">
                <Button variant="outline" size="sm" onClick={() => setSelectedWO(null)} className="text-xs">
                  Close
                </Button>

                <div className="flex items-center gap-2">
                  {selectedWO.workflowStage === "requested" && (
                    <Button 
                      size="sm" 
                      onClick={() => handleAdvanceStage(selectedWO, "assigned")}
                      className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
                    >
                      Assign Vendor & Technician <ArrowRight className="h-3.5 w-3.5 ml-1" />
                    </Button>
                  )}
                  {selectedWO.workflowStage === "assigned" && (
                    <Button 
                      size="sm" 
                      onClick={() => handleAdvanceStage(selectedWO, "in_progress")}
                      className="bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold"
                    >
                      Start Maintenance Work <ArrowRight className="h-3.5 w-3.5 ml-1" />
                    </Button>
                  )}
                  {selectedWO.workflowStage === "in_progress" && (
                    <Button 
                      size="sm" 
                      onClick={() => handleAdvanceStage(selectedWO, "completed")}
                      className="bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold"
                    >
                      Mark Work Completed <ArrowRight className="h-3.5 w-3.5 ml-1" />
                    </Button>
                  )}
                  {selectedWO.workflowStage === "completed" && (can("approve:maintenance") || currentRole === "admin") && (
                    <Button 
                      size="sm" 
                      onClick={() => handleAdvanceStage(selectedWO, "approved")}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                    >
                      Manager Approve <ArrowRight className="h-3.5 w-3.5 ml-1" />
                    </Button>
                  )}
                  {selectedWO.workflowStage === "approved" && (
                    <Button 
                      size="sm" 
                      onClick={() => handleAdvanceStage(selectedWO, "closed")}
                      className="bg-green-700 hover:bg-green-800 text-white text-xs font-bold"
                    >
                      <FileCheck className="h-4 w-4 mr-1" /> Close Order & Issue Certificate
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Create Work Order Modal */}
      <Dialog open={createModalOpen} onOpenChange={setCreateModalOpen}>
        <DialogContent className="max-w-md p-6 bg-card">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <PlusCircle className="h-5 w-5 text-primary" />
              Initiate Maintenance Request
            </DialogTitle>
            <DialogDescription className="text-xs">
              Create a new annual AMC or corrective maintenance order.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 pt-2">
            <div>
              <label className="text-xs font-medium">Target Fire Extinguisher</label>
              <Select value={selectedAssetId} onValueChange={setSelectedAssetId}>
                <SelectTrigger className="h-8 text-xs mt-1">
                  <SelectValue placeholder="Select extinguisher..." />
                </SelectTrigger>
                <SelectContent>
                  {filteredAssets.map(a => (
                    <SelectItem key={a.id} value={a.id}>
                      [{a.assetTag}] {a.name} ({a.capacity})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs font-medium">Service Type</label>
                <Select value={serviceType} onValueChange={(val: any) => setServiceType(val)}>
                  <SelectTrigger className="h-8 text-xs mt-1">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="annual_maintenance">Annual AMC Overhaul</SelectItem>
                    <SelectItem value="recharge">Chemical Recharge</SelectItem>
                    <SelectItem value="valve_replacement">Valve Replacement</SelectItem>
                    <SelectItem value="hose_replacement">Hose Replacement</SelectItem>
                    <SelectItem value="emergency_repair">Emergency Repair</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-xs font-medium">Est. Cost (₹)</label>
                <Input 
                  type="number" 
                  value={serviceCost} 
                  onChange={(e) => setServiceCost(e.target.value)} 
                  className="h-8 text-xs mt-1" 
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-medium">Authorized Vendor Name</label>
              <Input 
                value={vendorName} 
                onChange={(e) => setVendorName(e.target.value)} 
                className="h-8 text-xs mt-1" 
              />
            </div>

            <div>
              <label className="text-xs font-medium">Findings & Service Scope</label>
              <Textarea 
                value={findings} 
                onChange={(e) => setFindings(e.target.value)} 
                className="text-xs h-18 resize-none mt-1" 
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setCreateModalOpen(false)}>Cancel</Button>
              <Button size="sm" onClick={handleCreateWO} className="bg-primary text-primary-foreground font-bold">
                Create Order
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
