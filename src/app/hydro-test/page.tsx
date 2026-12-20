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
import { LocalLanguageTextarea } from "@/components/shared/local-language-textarea";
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
  const [notesLanguage, setNotesLanguage] = useState("en-IN");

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
        <main className="p-3.5 sm:p-4 lg:p-8 space-y-5 sm:space-y-6 lg:space-y-8 min-w-0 w-full max-w-full overflow-x-hidden">
          {/* Top Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-border/60">
            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl font-extrabold font-headline tracking-tight text-white flex items-center gap-3">
                <div className="icon-tile-cyan h-10 w-10">
                  <Activity className="h-5 w-5" />
                </div>
                Hydrostatic Pressure Testing Center
              </h1>
              <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
                PESO & BIS IS 2190 statutory pressure testing registry (3-5 year hydrostatic stretch certification).
              </p>
            </div>

            {can("create:hydro-test") && (
              <Button 
                size="sm" 
                onClick={() => setCreateModalOpen(true)}
                className="h-10 px-4 gap-2 text-xs sm:text-sm bg-primary text-white font-bold rounded-xl shadow-md hover:bg-primary/90"
              >
                <PlusCircle className="h-4 w-4" /> Record Hydrostatic Test
              </Button>
            )}
          </div>

          {/* Overdue Hydro Banner if any */}
          {overdueHydroAssets.length > 0 && (
            <div className="rounded-2xl border border-red-500/40 bg-red-500/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
              <div className="flex items-center gap-3.5">
                <div className="icon-tile-red h-10 w-10">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-red-400 font-headline">
                    Statutory Hydrostatic Re-Test Overdue ({overdueHydroAssets.length} Cylinders)
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                    Cylinders past their 5-year PESO / BIS pressure test deadline must be depressurized and tested immediately.
                  </p>
                </div>
              </div>
              <Button 
                size="sm" 
                variant="destructive" 
                className="h-10 px-4 text-xs sm:text-sm font-bold rounded-xl shrink-0"
                onClick={() => setCreateModalOpen(true)}
              >
                Schedule Hydro Test
              </Button>
            </div>
          )}

          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
            <Card className="p-5 lg:p-6 bg-card/90 border border-border/80 rounded-2xl shadow-md stat-card-glow">
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm text-slate-400 font-bold uppercase tracking-wider">Certified Tests</span>
                <div className="icon-tile-cyan h-10 w-10">
                  <ShieldCheck className="h-5 w-5" />
                </div>
              </div>
              <p className="text-3xl font-extrabold mt-3 text-white font-headline">{filteredHydroTests.length}</p>
              <span className="text-xs text-slate-400 mt-1 block">PESO accredited records</span>
            </Card>

            <Card className="p-5 lg:p-6 bg-card/90 border border-border/80 rounded-2xl shadow-md stat-card-glow">
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm text-slate-400 font-bold uppercase tracking-wider">Pass Rate</span>
                <div className="icon-tile-emerald h-10 w-10">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
              </div>
              <p className="text-3xl font-extrabold mt-3 text-emerald-400 font-headline">100%</p>
              <span className="text-xs text-emerald-400 mt-1 block">Zero cylinder ruptures</span>
            </Card>

            <Card className="p-5 lg:p-6 bg-card/90 border border-border/80 rounded-2xl shadow-md stat-card-glow">
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm text-slate-400 font-bold uppercase tracking-wider">Overdue Cylinders</span>
                <div className="icon-tile-red h-10 w-10">
                  <AlertTriangle className="h-5 w-5" />
                </div>
              </div>
              <p className="text-3xl font-extrabold mt-3 text-red-400 font-headline">{overdueHydroAssets.length}</p>
              <span className="text-xs text-red-300/80 mt-1 block">Require immediate testing</span>
            </Card>

            <Card className="p-5 lg:p-6 bg-card/90 border border-border/80 rounded-2xl shadow-md stat-card-glow">
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm text-slate-400 font-bold uppercase tracking-wider">Next Due Batch</span>
                <div className="icon-tile-amber h-10 w-10">
                  <Calendar className="h-5 w-5" />
                </div>
              </div>
              <p className="text-3xl font-extrabold mt-3 text-amber-400 font-headline">Q4 2026</p>
              <span className="text-xs text-slate-400 mt-1 block font-mono">Scheduled cycle</span>
            </Card>
          </div>

          {/* Hydro Records Table */}
          <Card className="overflow-hidden border border-border/80 bg-card/90 rounded-2xl shadow-md">
            <CardHeader className="p-5 border-b border-border/60">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <CardTitle className="text-base font-bold text-white font-headline">Hydrostatic Test Certification Ledger</CardTitle>
                  <CardDescription className="text-xs sm:text-sm text-slate-400 mt-0.5">Certified pressure holding records and volumetric stretch calculations.</CardDescription>
                </div>
                <div className="w-full sm:w-80 relative">
                  <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                  <Input 
                    placeholder="Search Test #, Tag, Certificate..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 h-10 text-sm bg-slate-900/60 border-border rounded-xl"
                  />
                </div>
              </div>
            </CardHeader>

            <div className="overflow-x-auto">
              <Table className="min-w-[800px]">
                <TableHeader className="bg-slate-900/80">
                  <TableRow className="border-border/60">
                    <TableHead className="text-xs font-bold uppercase text-slate-400 py-3.5 pl-6">Test ID & Cert #</TableHead>
                    <TableHead className="text-xs font-bold uppercase text-slate-400">Asset Tag</TableHead>
                    <TableHead className="text-xs font-bold uppercase text-slate-400">Test Pressure</TableHead>
                    <TableHead className="text-xs font-bold uppercase text-slate-400">Holding Duration</TableHead>
                    <TableHead className="text-xs font-bold uppercase text-slate-400">Authorized Inspector</TableHead>
                    <TableHead className="text-xs font-bold uppercase text-slate-400">Test Date</TableHead>
                    <TableHead className="text-xs font-bold uppercase text-slate-400">Next Due</TableHead>
                    <TableHead className="text-xs font-bold uppercase text-slate-400 text-right pr-6">Result</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {displayTests.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={8} className="h-36 text-center text-sm text-slate-400">
                        No hydrostatic tests found matching your search.
                      </TableCell>
                    </TableRow>
                  ) : (
                    displayTests.map((test) => (
                      <TableRow key={test.id} className="hover:bg-slate-800/40 border-border/60 transition-colors">
                        <TableCell className="py-4 pl-6">
                          <div className="space-y-0.5">
                            <span className="font-mono text-sm font-bold text-primary">{test.testId}</span>
                            <p className="font-mono text-xs text-slate-400">{test.certificateNumber}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-primary/10 border border-primary/30 text-primary">
                            {test.assetTag}
                          </span>
                        </TableCell>
                        <TableCell className="font-mono text-sm font-bold text-cyan-400">
                          {test.testPressureBar} bar
                        </TableCell>
                        <TableCell className="text-xs sm:text-sm font-mono text-slate-300">
                          {test.holdingDurationMinutes} mins
                        </TableCell>
                        <TableCell className="text-xs sm:text-sm">
                          <p className="font-medium text-white">{test.certifiedInspector}</p>
                          <p className="text-xs text-slate-400 truncate max-w-[200px]">{test.testedByVendor}</p>
                        </TableCell>
                        <TableCell className="font-mono text-xs text-slate-400">
                          {test.testDate}
                        </TableCell>
                        <TableCell className="font-mono text-xs font-bold text-emerald-400">
                          {test.nextHydroDue}
                        </TableCell>
                        <TableCell className="text-right pr-6">
                          <Badge variant="outline" className="text-xs uppercase font-bold text-emerald-400 bg-emerald-500/10 border-emerald-500/30 px-2.5 py-0.5">
                            {test.result}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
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
              <LocalLanguageTextarea
                value={notes}
                onChange={setNotes}
                language={notesLanguage}
                onLanguageChange={setNotesLanguage}
                className="text-xs h-20 resize-none mt-1"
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
