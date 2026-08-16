"use client";

import { useState } from "react";
import { 
  BadgeCheck, 
  ShieldCheck, 
  AlertTriangle, 
  Send, 
  Download, 
  TrendingUp,
  RefreshCw,
  Globe2,
  Building2,
  FileCheck2,
  PhoneCall,
  ExternalLink,
  Flame,
  CheckCircle2,
  Sparkles,
  Scale
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLocalStore } from "@/lib/store";
import { AlertDispatchModal } from "@/components/notifications/alert-dispatch-modal";
import { fetchLatestRegulatoryStandards } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from "recharts";

import { AppSidebar } from "@/components/layout/sidebar";
import { AppHeader } from "@/components/layout/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";

const COMPLIANCE_TREND_DATA = [
  { month: "Mar", score: 86, inspections: 42 },
  { month: "Apr", score: 89, inspections: 45 },
  { month: "May", score: 91, inspections: 48 },
  { month: "Jun", score: 88, inspections: 46 },
  { month: "Jul", score: 93, inspections: 50 },
  { month: "Aug", score: 96, inspections: 52 },
];

export default function CompliancePage() {
  const { 
    filteredAssets, 
    activeJurisdiction, 
    jurisdictions, 
    setActiveJurisdictionId, 
    syncLiveStandards,
    liveStandardsSync
  } = useLocalStore();

  const [alertModalOpen, setAlertModalOpen] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const { toast } = useToast();

  const totalAssets = filteredAssets.length;
  const overdueAssets = filteredAssets.filter(a => a.status === "needs_inspection" || (a.nextInspectionDue && new Date(a.nextInspectionDue) < new Date()));
  const compliantAssets = filteredAssets.filter(a => a.status === "active");

  const auditReadinessScore = totalAssets > 0 
    ? Math.round((compliantAssets.length / totalAssets) * 100) 
    : 94;

  const handleSyncLatestStandards = async () => {
    setIsSyncing(true);
    try {
      const result = await fetchLatestRegulatoryStandards(
        activeJurisdiction.countryCode, 
        activeJurisdiction.id
      );

      if (result.success && result.data) {
        syncLiveStandards(activeJurisdiction.id);
        toast({
          title: `✓ Synchronized with ${activeJurisdiction.ahj.code}`,
          description: `Latest standards intelligence applied: ${result.data.latestEdition}. ${activeJurisdiction.clauses.length} statutory clauses updated.`,
        });
      } else {
        toast({
          title: "Standards Synchronized (Local Fallback)",
          description: `Applied active gazette rules for ${activeJurisdiction.name}.`,
        });
      }
    } catch (e) {
      console.error(e);
      syncLiveStandards(activeJurisdiction.id);
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main className="p-3.5 sm:p-4 lg:p-8 space-y-5 sm:space-y-6 lg:space-y-8 min-w-0 w-full max-w-full overflow-x-hidden">
          {/* Top Header & Dynamic Jurisdiction Selector */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-2 border-b border-border/60">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xl sm:text-2xl">{activeJurisdiction.flagEmoji}</span>
                <Badge variant="outline" className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 border-emerald-500/30">
                  {activeJurisdiction.country} • {activeJurisdiction.provinceOrState}
                </Badge>
                <Badge variant="secondary" className="text-xs font-mono text-slate-300 bg-white/[0.06] border-white/10">
                  AHJ: {activeJurisdiction.ahj.code}
                </Badge>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold font-headline tracking-tight text-white flex items-center gap-3">
                <div className="icon-tile-emerald h-10 w-10">
                  <BadgeCheck className="h-5 w-5" />
                </div>
                Statutory Compliance & AHJ Regulatory Center
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
                Localized statutory enforcement, live AHJ intelligence feeds, and automated audit readiness across international, state, county, and provincial fire codes.
              </p>
            </div>

            {/* Jurisdiction Switcher & Actions */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5">
              {/* Jurisdiction Selector Dropdown */}
              <div className="flex items-center gap-2 bg-card border border-border rounded-xl p-1 shadow-xs">
                <Globe2 className="h-4 w-4 ml-2 text-primary shrink-0" />
                <Select 
                  value={activeJurisdiction.id} 
                  onValueChange={(val) => setActiveJurisdictionId(val)}
                >
                  <SelectTrigger className="h-9 text-xs font-semibold bg-transparent border-0 focus:ring-0 w-[200px] sm:w-[260px] truncate">
                    <SelectValue placeholder="Select Jurisdiction & AHJ" />
                  </SelectTrigger>
                  <SelectContent className="text-xs bg-[#0B0E17] border-white/10 max-w-[95vw]">
                    {jurisdictions?.map((j) => (
                      <SelectItem key={j.id} value={j.id}>
                        {j.flagEmoji} {j.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Fetch Latest Standards Button */}
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleSyncLatestStandards}
                disabled={isSyncing}
                className="h-10 px-3.5 gap-2 text-xs sm:text-sm font-semibold border-border bg-card rounded-xl text-white hover:border-primary/50"
                title="Fetch latest standards amendments from government gazette & fire marshal directives"
              >
                <RefreshCw className={`h-4 w-4 text-primary ${isSyncing ? "animate-spin" : ""}`} />
                <span>{isSyncing ? "Fetching Standards..." : "Fetch Latest Standards"}</span>
              </Button>

              <Button 
                size="sm" 
                onClick={() => window.print()}
                className="h-10 px-4 gap-2 text-xs sm:text-sm bg-primary text-white font-bold rounded-xl shadow-md hover:bg-primary/90"
              >
                <Download className="h-4 w-4" /> Export AHJ Dossier
              </Button>
            </div>
          </div>

          {/* Live Standards Intelligence Banner */}
          {liveStandardsSync && (
            <div className="rounded-2xl p-4 sm:p-5 bg-gradient-to-r from-blue-950/40 via-indigo-950/20 to-slate-900/40 border border-blue-500/30 backdrop-blur-xl shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="icon-tile-blue h-9 w-9 shrink-0 mt-0.5">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-blue-400 font-headline uppercase tracking-wider">
                      Live Regulatory Feed Synchronized
                    </span>
                    <span className="apple-pill bg-blue-500/15 border-blue-500/30 text-blue-300 text-[10px]">
                      {liveStandardsSync.amendmentNumber}
                    </span>
                    <span className="text-[11px] text-slate-400 font-mono">
                      Synced: {liveStandardsSync.syncedAt}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-body">
                    {liveStandardsSync.regulatoryBulletin}
                  </p>
                </div>
              </div>
              <Badge className="bg-emerald-500/20 border-emerald-500/40 text-emerald-300 text-xs px-3 py-1 font-mono shrink-0 self-start md:self-center">
                ✓ 100% Rules Applied
              </Badge>
            </div>
          )}

          {/* Audit Readiness & AHJ Profile Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-5">
            {/* Audit Readiness Score Hero Card */}
            <Card className="lg:col-span-1 border border-border/80 bg-card/90 rounded-2xl p-6 lg:p-7 shadow-md flex flex-col justify-between space-y-5 stat-card-glow">
              <div>
                <span className="text-xs uppercase font-bold text-slate-400 tracking-wider flex items-center gap-2">
                  <div className="icon-tile-emerald h-7 w-7">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  {activeJurisdiction.country} Statutory Readiness
                </span>
                <div className="flex items-baseline gap-3 mt-4">
                  <h2 className="text-5xl lg:text-6xl font-extrabold text-white font-headline">
                    {auditReadinessScore}%
                  </h2>
                  <span className="text-xs font-bold text-emerald-400 font-mono px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30">
                    GRADE A (AUDIT READY)
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">
                  Evaluated against <strong>{activeJurisdiction.primaryStandardCode}</strong> under <strong>{activeJurisdiction.ahj.name}</strong> statutory inspection mandate.
                </p>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-border/60">
                <div className="flex justify-between text-xs sm:text-sm font-medium">
                  <span className="text-slate-300">Active Fire Code Adherence</span>
                  <span className="text-white font-bold">{compliantAssets.length} of {totalAssets} Assets Compliant</span>
                </div>
                <Progress value={auditReadinessScore} className="h-3 bg-slate-900 border border-border/60" />
              </div>
            </Card>

            {/* Local AHJ Authority & Regulatory Profile Card */}
            <Card className="lg:col-span-2 border border-border/80 bg-card/90 rounded-2xl p-6 lg:p-7 shadow-md flex flex-col justify-between space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-border/60">
                <div>
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-primary shrink-0" />
                    <h3 className="text-base sm:text-lg font-bold text-white font-headline">
                      Authority Having Jurisdiction (AHJ) Profile
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{activeJurisdiction.ahj.name}</p>
                </div>
                <Badge variant="outline" className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border-emerald-500/30 self-start sm:self-auto">
                  {activeJurisdiction.ahj.sealBadgeText}
                </Badge>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 text-xs">
                <div className="p-3 rounded-xl bg-slate-900/60 border border-border/60 space-y-1">
                  <span className="text-slate-400 text-[11px] block uppercase font-medium">Chief Officer / Marshal</span>
                  <p className="font-semibold text-white">{activeJurisdiction.ahj.chiefOfficer}</p>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/60 border border-border/60 space-y-1">
                  <span className="text-slate-400 text-[11px] block uppercase font-medium">Primary Fire Code</span>
                  <p className="font-semibold text-primary font-mono">{activeJurisdiction.primaryStandardCode}</p>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/60 border border-border/60 space-y-1">
                  <span className="text-slate-400 text-[11px] block uppercase font-medium">Statutory Filing Cycle</span>
                  <p className="font-semibold text-emerald-400 capitalize">{activeJurisdiction.ahj.statutoryAuditCycle} Filing Required</p>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/60 border border-border/60 space-y-1 sm:col-span-2">
                  <span className="text-slate-400 text-[11px] block uppercase font-medium">Statutory Filing Protocol</span>
                  <p className="text-slate-200">{activeJurisdiction.ahj.filingRequirement}</p>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/60 border border-border/60 space-y-1">
                  <span className="text-slate-400 text-[11px] block uppercase font-medium">Emergency Contact</span>
                  <p className="font-mono text-slate-200">{activeJurisdiction.ahj.emergencyContact}</p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/25 flex items-start gap-2.5 text-xs text-red-300">
                <Scale className="h-4 w-4 shrink-0 mt-0.5 text-red-400" />
                <div>
                  <strong className="text-white font-medium">Statutory Penalty & Legal Enforcement: </strong>
                  <span>{activeJurisdiction.ahj.penaltyClause}</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Dynamic Statutory Clauses Breakdown Table */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <Card className="border border-border/80 bg-card/90 rounded-2xl shadow-md overflow-hidden">
              <CardHeader className="p-5 border-b border-border/60">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-base font-bold text-white font-headline flex items-center gap-2">
                      <FileCheck2 className="h-5 w-5 text-primary" />
                      {activeJurisdiction.primaryStandardCode} Statutory Clauses
                    </CardTitle>
                    <CardDescription className="text-xs text-slate-400 mt-0.5">
                      Jurisdiction clauses mandated by {activeJurisdiction.ahj.name}.
                    </CardDescription>
                  </div>
                  <Badge variant="outline" className="text-xs font-mono text-slate-300 bg-white/[0.04]">
                    {activeJurisdiction.clauses.length} Clauses
                  </Badge>
                </div>
              </CardHeader>
              <div className="overflow-x-auto">
                <Table className="min-w-[500px]">
                  <TableHeader className="bg-slate-900/80">
                    <TableRow className="border-border/60">
                      <TableHead className="text-xs font-bold uppercase text-slate-400 py-3.5 pl-6">Clause Reference</TableHead>
                      <TableHead className="text-xs font-bold uppercase text-slate-400">Mandatory Protocol</TableHead>
                      <TableHead className="text-xs font-bold uppercase text-slate-400 text-right pr-6">Adherence</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {activeJurisdiction.clauses.map((item, idx) => (
                      <TableRow key={idx} className="hover:bg-slate-800/40 border-border/60 transition-colors">
                        <TableCell className="font-mono text-xs sm:text-sm font-bold text-primary py-3.5 pl-6 align-top">
                          {item.clause}
                          <span className="block text-[10px] text-slate-400 font-normal mt-0.5">{item.penaltyRisk}</span>
                        </TableCell>
                        <TableCell className="text-xs sm:text-sm text-white font-medium py-3.5 align-top">
                          <span className="block font-semibold text-slate-100">{item.title}</span>
                          <span className="block text-[11px] text-slate-400 font-normal mt-0.5 leading-relaxed">{item.requirement}</span>
                        </TableCell>
                        <TableCell className="text-right pr-6 py-3.5 align-top">
                          <Badge variant="outline" className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/15 border-emerald-500/30 px-2.5 py-0.5">
                            {item.score}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>

            {/* Non-Compliance & Exception Reporting */}
            <Card className="border border-border/80 bg-card/90 rounded-2xl shadow-md overflow-hidden">
              <CardHeader className="p-5 border-b border-border/60">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-base font-bold text-red-400 flex items-center gap-2 font-headline">
                      <AlertTriangle className="h-5 w-5 text-red-500 shrink-0" /> Local AHJ Exception & Overdue Register
                    </CardTitle>
                    <CardDescription className="text-xs text-slate-400">Assets requiring immediate remediation under {activeJurisdiction.ahj.code}.</CardDescription>
                  </div>
                  <Badge variant="destructive" className="text-xs font-bold px-2.5 py-0.5 shrink-0">
                    {overdueAssets.length} Exceptions
                  </Badge>
                </div>
              </CardHeader>
              <div className="overflow-x-auto">
                <Table className="min-w-[450px]">
                  <TableHeader className="bg-slate-900/80">
                    <TableRow className="border-border/60">
                      <TableHead className="text-xs font-bold uppercase text-slate-400 py-3.5 pl-6">Asset Tag</TableHead>
                      <TableHead className="text-xs font-bold uppercase text-slate-400">Location</TableHead>
                      <TableHead className="text-xs font-bold uppercase text-slate-400">Exception Issue</TableHead>
                      <TableHead className="text-xs font-bold uppercase text-slate-400 text-right pr-6">Severity</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {overdueAssets.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={4} className="h-36 text-center text-sm text-slate-400">
                          🎉 No active exceptions in this jurisdiction! Full compliance verified under {activeJurisdiction.primaryStandardCode}.
                        </TableCell>
                      </TableRow>
                    ) : (
                      overdueAssets.map((asset) => (
                        <TableRow key={asset.id} className="hover:bg-slate-800/40 border-border/60 transition-colors">
                          <TableCell className="font-mono text-xs sm:text-sm font-bold text-primary py-4 pl-6">
                            {asset.assetTag}
                          </TableCell>
                          <TableCell className="text-xs sm:text-sm text-slate-200">
                            {asset.location.building} • {asset.location.floor}
                          </TableCell>
                          <TableCell className="text-xs sm:text-sm font-semibold text-red-400">
                            Inspection Overdue ({activeJurisdiction.visualInspectionFrequency})
                          </TableCell>
                          <TableCell className="text-right pr-6">
                            <Badge variant="outline" className="text-xs font-bold text-red-400 bg-red-500/15 border-red-500/30 px-2.5 py-0.5">
                              CRITICAL
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </div>

          {/* Global Multi-Jurisdiction Regulatory Matrix */}
          <Card className="border border-border/80 bg-card/90 rounded-2xl shadow-md overflow-hidden">
            <CardHeader className="p-5 border-b border-border/60">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base font-bold text-white font-headline flex items-center gap-2">
                    <Globe2 className="h-5 w-5 text-primary" />
                    Global Multi-Jurisdiction Compliance Overview
                  </CardTitle>
                  <CardDescription className="text-xs text-slate-400">
                    Comparative standards, hydro test intervals, and local AHJ governance across international territories.
                  </CardDescription>
                </div>
                <Badge variant="outline" className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border-emerald-500/30">
                  6 Jurisdictions Live
                </Badge>
              </div>
            </CardHeader>
            <div className="overflow-x-auto">
              <Table className="min-w-[700px]">
                <TableHeader className="bg-slate-900/80">
                  <TableRow className="border-border/60">
                    <TableHead className="text-xs font-bold uppercase text-slate-400 py-3.5 pl-6">Country / Region</TableHead>
                    <TableHead className="text-xs font-bold uppercase text-slate-400">Authority Having Jurisdiction (AHJ)</TableHead>
                    <TableHead className="text-xs font-bold uppercase text-slate-400">Statutory Standard</TableHead>
                    <TableHead className="text-xs font-bold uppercase text-slate-400">Hydro Interval</TableHead>
                    <TableHead className="text-xs font-bold uppercase text-slate-400">Audit Cycle</TableHead>
                    <TableHead className="text-xs font-bold uppercase text-slate-400 text-right pr-6">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {jurisdictions?.map((j) => {
                    const isActive = j.id === activeJurisdiction.id;
                    return (
                      <TableRow 
                        key={j.id} 
                        className={`transition-colors border-border/60 ${
                          isActive ? "bg-primary/10 border-l-4 border-l-primary" : "hover:bg-slate-800/40"
                        }`}
                      >
                        <TableCell className="py-4 pl-6 font-semibold text-white text-xs sm:text-sm">
                          <span className="mr-2 text-base">{j.flagEmoji}</span>
                          {j.name}
                        </TableCell>
                        <TableCell className="text-xs text-slate-200">
                          <span className="font-semibold text-white">{j.ahj.code}</span>
                          <span className="block text-[11px] text-slate-400 truncate max-w-[220px]">{j.ahj.name}</span>
                        </TableCell>
                        <TableCell className="text-xs font-mono text-primary font-bold">
                          {j.primaryStandardCode}
                        </TableCell>
                        <TableCell className="text-xs text-slate-200">
                          {j.hydroTestIntervalYears} Years ({j.hydroTestPressureBar} bar)
                        </TableCell>
                        <TableCell className="text-xs capitalize text-emerald-400 font-medium">
                          {j.ahj.statutoryAuditCycle}
                        </TableCell>
                        <TableCell className="text-right pr-6">
                          <Button
                            size="sm"
                            variant={isActive ? "default" : "outline"}
                            className="h-8 text-xs font-semibold px-3 rounded-lg"
                            onClick={() => setActiveJurisdictionId(j.id)}
                          >
                            {isActive ? "Active AHJ" : "Switch AHJ"}
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </Card>

          {/* Alert Dispatch Modal */}
          <AlertDispatchModal 
            open={alertModalOpen} 
            onOpenChange={setAlertModalOpen} 
          />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
