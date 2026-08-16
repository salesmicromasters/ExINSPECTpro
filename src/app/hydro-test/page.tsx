"use client";

import { useState } from "react";
import { 
  Activity, 
  PlusCircle, 
  ShieldCheck, 
  AlertTriangle, 
  Clock, 
  Search, 
  Award, 
  CheckCircle2, 
  FileText,
  Calendar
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
import type { HydroTestRecord } from "@/lib/types";

import { AppSidebar } from "@/components/layout/sidebar";
import { AppHeader } from "@/components/layout/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";

export default function HydroTestPage() {
  const { filteredHydroTests, filteredAssets, addHydroTest } = useLocalStore();
  const { can, currentUser, currentRole } = useRole();
  const { toast } = useToast();

  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // New Hydro Test Form State
  const [selectedAssetId, setSelectedAssetId] = useState<string>(filteredAssets[0]?.id || "");
  const [testPressureBar, setTestPressureBar] = useState("30");
  const [holdingDurationMinutes, setHoldingDurationMinutes] = useState("2.5");
  const [result, setResult] = useState<HydroTestRecord["result"]>("pass");
  const [cylinderCondition, setCylinderCondition] = useState<HydroTestRecord["cylinderCondition"]>("excellent");
  const [testedByVendor, setTestedByVendor] = useState("Ceasefire Authorized Hydro Station (PESO Reg)");
  const [certifiedInspector, setCertifiedInspector] = useState("Er. Ramesh Kulkarni (PESO Reg #HY-8812)");
  const [notes, setNotes] = useState("Passed hydrostatic stretch test. Zero permanent volumetric expansion.");

  const overdueHydroAssets = filteredAssets.filter(a => {
    if (!a.nextHydroTestDue) return false;
    return new Date(a.nextHydroTestDue) < new Date();
  });

  const handleRecordTest = () => {
    const asset = filteredAssets.find(a => a.id === selectedAssetId) || filteredAssets[0];
    if (!asset) return;

    const nextDue = new Date();
    // 5 year interval for dry chemical / water / clean agent; 5 years for CO2
    nextDue.setFullYear(nextDue.getFullYear() + 5);

    const certNum = `HC-BIS-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    addHydroTest({
      assetId: asset.id,
      assetTag: asset.assetTag,
      site: asset.location.siteId,
      scheduledDate: new Date().toISOString().split("T")[0],
      testDate: new Date().toISOString().split("T")[0],
      testPressureBar: parseFloat(testPressureBar) || 30,
      holdingDurationMinutes: parseFloat(holdingDurationMinutes) || 2.5,
      result,
      cylinderCondition,
      testedByVendor,
      certifiedInspector,
      certificateNumber: certNum,
      nextHydroDue: nextDue.toISOString().split("T")[0],
      notes
    }, currentUser.name, currentRole);

    toast({
      title: "Hydrostatic Test Recorded",
      description: `Test logged for ${asset.assetTag}. Certificate #${certNum} generated.`,
    });

    setCreateModalOpen(false);
  };

  const displayTests = filteredHydroTests.filter(h => 
    h.testId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    h.assetTag.toLowerCase().includes(searchQuery.toLowerCase()) ||
    h.certificateNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    h.certifiedInspector.toLowerCase().includes(searchQuery.toLowerCase())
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
            <Activity className="h-6 w-6 text-cyan-400" />
            Hydrostatic Pressure Testing Center
          </h1>
          <p className="text-xs text-muted-foreground">
            PESO & BIS IS 2190 statutory pressure testing registry (3-5 year hydrostatic stretch certification).
          </p>
        </div>

        {can("create:hydro-test") && (
          <Button 
            size="sm" 
            onClick={() => setCreateModalOpen(true)}
            className="h-9 gap-1.5 text-xs bg-primary text-primary-foreground font-semibold"
          >
            <PlusCircle className="h-4 w-4" /> Record Hydrostatic Test
          </Button>
        )}
      </div>

      {/* Overdue Hydro Banner if any */}
      {overdueHydroAssets.length > 0 && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-red-600 text-white">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-red-400">
                Statutory Hydrostatic Re-Test Overdue ({overdueHydroAssets.length} Cylinders)
              </h4>
              <p className="text-xs text-muted-foreground">
                Cylinders past their 5-year PESO / BIS pressure test deadline must be depressurized and tested immediately.
              </p>
            </div>
          </div>
          <Button 
            size="sm" 
            variant="destructive" 
            className="text-xs font-bold"
            onClick={() => setCreateModalOpen(true)}
          >
            Schedule Hydro Test
          </Button>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className="p-4 bg-card/60 backdrop-blur-xs border shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-medium">Certified Tests</span>
            <ShieldCheck className="h-4 w-4 text-cyan-400" />
          </div>
          <p className="text-2xl font-bold mt-1 text-foreground">{filteredHydroTests.length}</p>
          <span className="text-[10px] text-muted-foreground">PESO accredited records</span>
        </Card>

        <Card className="p-4 bg-card/60 backdrop-blur-xs border shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-medium">Pass Rate</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-bold mt-1 text-emerald-400">100%</p>
          <span className="text-[10px] text-emerald-500/80 font-medium">Zero cylinder ruptures</span>
        </Card>

        <Card className="p-4 bg-card/60 backdrop-blur-xs border shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-medium">Overdue Cylinders</span>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </div>
          <p className="text-2xl font-bold mt-1 text-red-400">{overdueHydroAssets.length}</p>
          <span className="text-[10px] text-red-400/80 font-medium">Require immediate testing</span>
        </Card>

        <Card className="p-4 bg-card/60 backdrop-blur-xs border shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-medium">Next Due Batch</span>
            <Calendar className="h-4 w-4 text-amber-500" />
          </div>
          <p className="text-2xl font-bold mt-1 text-amber-400">Q4 2026</p>
          <span className="text-[10px] text-muted-foreground font-mono">Scheduled cycle</span>
        </Card>
      </div>

      {/* Hydro Records Table */}
      <Card className="overflow-hidden border bg-card/60 shadow-xs">
        <CardHeader className="p-4 border-b">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <CardTitle className="text-sm">Hydrostatic Test Certification Ledger</CardTitle>
              <CardDescription className="text-xs">Certified pressure holding records and volumetric stretch calculations.</CardDescription>
            </div>
            <div className="w-full sm:w-72 relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search Test #, Tag, Certificate..." 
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
              <TableHead className="text-xs font-bold">Test ID & Cert #</TableHead>
              <TableHead className="text-xs font-bold">Asset Tag</TableHead>
              <TableHead className="text-xs font-bold">Test Pressure</TableHead>
              <TableHead className="text-xs font-bold">Holding Duration</TableHead>
              <TableHead className="text-xs font-bold">Authorized Inspector</TableHead>
              <TableHead className="text-xs font-bold">Test Date</TableHead>
              <TableHead className="text-xs font-bold">Next Due</TableHead>
              <TableHead className="text-xs font-bold text-right">Result</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayTests.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="h-32 text-center text-xs text-muted-foreground">
                  No hydrostatic tests found matching your search.
                </TableCell>
              </TableRow>
            ) : (
              displayTests.map((test) => (
                <TableRow key={test.id} className="hover:bg-muted/30">
                  <TableCell>
                    <div className="space-y-0.5">
                      <span className="font-mono text-xs font-bold text-primary">{test.testId}</span>
                      <p className="font-mono text-[10px] text-muted-foreground">{test.certificateNumber}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-primary/10 border border-primary/20 text-primary">
                      {test.assetTag}
                    </span>
                  </TableCell>
                  <TableCell className="font-mono text-xs font-bold text-cyan-400">
                    {test.testPressureBar} bar
                  </TableCell>
                  <TableCell className="text-xs font-mono">
                    {test.holdingDurationMinutes} mins
                  </TableCell>
                  <TableCell className="text-xs">
                    <p className="font-medium text-foreground">{test.certifiedInspector}</p>
                    <p className="text-[10px] text-muted-foreground truncate max-w-[180px]">{test.testedByVendor}</p>
                  </TableCell>
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    {test.testDate}
                  </TableCell>
                  <TableCell className="font-mono text-xs font-bold text-emerald-400">
                    {test.nextHydroDue}
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant="outline" className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-500/10 border-emerald-500/30">
                      {test.result}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>

      {/* Record Hydro Test Modal */}
      <Dialog open={createModalOpen} onOpenChange={setCreateModalOpen}>
        <DialogContent className="max-w-md p-6 bg-card">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-base">
              <Activity className="h-5 w-5 text-primary" />
              Log Hydrostatic Pressure Test
            </DialogTitle>
            <DialogDescription className="text-xs">
              Record cylinder hydraulic pressure holding and volumetric expansion.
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
                <label className="text-xs font-medium">Test Pressure (bar)</label>
                <Input 
                  type="number" 
                  value={testPressureBar} 
                  onChange={(e) => setTestPressureBar(e.target.value)} 
                  className="h-8 text-xs mt-1 font-mono" 
                />
              </div>

              <div>
                <label className="text-xs font-medium">Holding Duration (mins)</label>
                <Input 
                  type="number" 
                  step="0.5" 
                  value={holdingDurationMinutes} 
                  onChange={(e) => setHoldingDurationMinutes(e.target.value)} 
                  className="h-8 text-xs mt-1 font-mono" 
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs font-medium">Test Result</label>
                <Select value={result} onValueChange={(val: any) => setResult(val)}>
                  <SelectTrigger className="h-8 text-xs mt-1">
                    <SelectValue placeholder="Result" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pass">PASS (Compliant)</SelectItem>
                    <SelectItem value="fail">FAIL (Deformed / Leak)</SelectItem>
                    <SelectItem value="permanent_expansion">Permanent Expansion &gt; 10%</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-xs font-medium">Cylinder Condition</label>
                <Select value={cylinderCondition} onValueChange={(val: any) => setCylinderCondition(val)}>
                  <SelectTrigger className="h-8 text-xs mt-1">
                    <SelectValue placeholder="Condition" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excellent">Excellent</SelectItem>
                    <SelectItem value="minor_pitting">Minor Pitting</SelectItem>
                    <SelectItem value="rejected">Rejected / Condemned</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="text-xs font-medium">Certified PESO Inspector Name & Reg #</label>
              <Input 
                value={certifiedInspector} 
                onChange={(e) => setCertifiedInspector(e.target.value)} 
                className="h-8 text-xs mt-1" 
              />
            </div>

            <div>
              <label className="text-xs font-medium">Inspector Test Observations & Notes</label>
              <Textarea 
                value={notes} 
                onChange={(e) => setNotes(e.target.value)} 
                className="text-xs h-16 resize-none mt-1" 
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setCreateModalOpen(false)}>Cancel</Button>
              <Button size="sm" onClick={handleRecordTest} className="bg-primary text-primary-foreground font-bold">
                Authorize & Log Test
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
