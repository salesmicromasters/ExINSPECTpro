"use client";

import { useState } from "react";
import { 
  BadgeCheck, 
  ShieldCheck, 
  AlertTriangle, 
  Clock, 
  CheckCircle2, 
  Send, 
  Download, 
  FileText, 
  Building2, 
  Flame, 
  BarChart3,
  TrendingUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useLocalStore } from "@/lib/store";
import { AlertDispatchModal } from "@/components/notifications/alert-dispatch-modal";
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

const BIS_CLAUSES = [
  { clause: "IS 2190: Cl 12.1", title: "Monthly Visual Inspection Protocol", status: "Compliant", score: "100%" },
  { clause: "IS 2190: Cl 12.2", title: "Annual Maintenance & Overhaul (AMC)", status: "Compliant", score: "98%" },
  { clause: "IS 2190: Cl 12.3", title: "5-Year Hydrostatic Stretch Testing", status: "Attention Needed", score: "88%" },
  { clause: "IS 15683: Cl 8.4", title: "BIS ISI Stamping & Label Legibility", status: "Compliant", score: "100%" },
  { clause: "NFPA 10: Cl 7.2", title: "Operating Pressure & Tamper Seal Integrity", status: "Compliant", score: "99%" },
];

export default function CompliancePage() {
  const { filteredAssets } = useLocalStore();
  const [alertModalOpen, setAlertModalOpen] = useState(false);

  const totalAssets = filteredAssets.length;
  const overdueAssets = filteredAssets.filter(a => a.status === "needs_inspection" || (a.nextInspectionDue && new Date(a.nextInspectionDue) < new Date()));
  const compliantAssets = filteredAssets.filter(a => a.status === "active");

  const auditReadinessScore = totalAssets > 0 
    ? Math.round((compliantAssets.length / totalAssets) * 100) 
    : 92;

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
                  <BadgeCheck className="h-5 w-5" />
                </div>
                BIS Compliance & Audit Readiness Center
              </h1>
              <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
                Continuous statutory auditing against Bureau of Indian Standards (IS 2190:2010 / IS 15683) and PESO life-safety codes.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setAlertModalOpen(true)}
                className="h-10 px-3.5 gap-2 text-xs sm:text-sm font-semibold border-border bg-card rounded-xl text-white hover:border-primary/50"
              >
                <Send className="h-4 w-4 text-primary" /> Test Alert Dispatch (Teams / Email)
              </Button>

              <Button 
                size="sm" 
                onClick={() => window.print()}
                className="h-10 px-4 gap-2 text-xs sm:text-sm bg-primary text-white font-bold rounded-xl shadow-md hover:bg-primary/90"
              >
                <Download className="h-4 w-4" /> Export BIS Audit Dossier
              </Button>
            </div>
          </div>

          {/* Audit Readiness Score Hero Card */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-5">
            <Card className="lg:col-span-1 border border-border/80 bg-card/90 rounded-2xl p-6 lg:p-7 shadow-md flex flex-col justify-between space-y-5 stat-card-glow">
              <div>
                <span className="text-xs uppercase font-bold text-slate-400 tracking-wider flex items-center gap-2">
                  <div className="icon-tile-emerald h-7 w-7">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  Enterprise Audit Readiness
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
                  Based on monthly inspection logs, tamper seal integrity, AMC records, and hydrostatic certifications.
                </p>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-border/60">
                <div className="flex justify-between text-xs sm:text-sm font-medium">
                  <span className="text-slate-300">Overall Statutory Compliance</span>
                  <span className="text-white font-bold">{compliantAssets.length} of {totalAssets} Assets Compliant</span>
                </div>
                <Progress value={auditReadinessScore} className="h-3 bg-slate-900 border border-border/60" />
              </div>
            </Card>

            {/* Compliance Trend Chart */}
            <Card className="lg:col-span-2 border border-border/80 bg-card/90 rounded-2xl shadow-md p-6 lg:p-7 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <CardTitle className="text-base font-bold text-white flex items-center gap-2.5 font-headline">
                    <TrendingUp className="h-5 w-5 text-primary" /> 6-Month BIS Compliance Trend Analysis
                  </CardTitle>
                  <CardDescription className="text-xs sm:text-sm text-slate-400 mt-0.5">Continuous improvement score across multi-site facilities.</CardDescription>
                </div>
                <Badge variant="outline" className="text-xs text-emerald-400 font-mono font-bold px-2.5 py-1 bg-emerald-500/10 border-emerald-500/30">
                  +10% vs Q1
                </Badge>
              </div>

              <div className="h-56 sm:h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={COMPLIANCE_TREND_DATA} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <defs>
                      <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                    <YAxis domain={[75, 100]} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#070A12', borderColor: '#334155', borderRadius: '12px', fontSize: '13px', color: '#fff' }}
                    />
                    <Area type="monotone" dataKey="score" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#scoreGrad)" name="Compliance Score %" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>

          {/* BIS Standard Clauses Table */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <Card className="border border-border/80 bg-card/90 rounded-2xl shadow-md overflow-hidden">
              <CardHeader className="p-5 border-b border-border/60">
                <CardTitle className="text-base font-bold text-white font-headline">BIS Standard Clause Breakdown</CardTitle>
                <CardDescription className="text-xs text-slate-400">Statutory verification against IS 2190 & IS 15683 protocols.</CardDescription>
              </CardHeader>
              <div className="overflow-x-auto">
                <Table className="min-w-[450px]">
                  <TableHeader className="bg-slate-900/80">
                    <TableRow className="border-border/60">
                      <TableHead className="text-xs font-bold uppercase text-slate-400 py-3.5 pl-6">Clause & Protocol</TableHead>
                      <TableHead className="text-xs font-bold uppercase text-slate-400">Scope Description</TableHead>
                      <TableHead className="text-xs font-bold uppercase text-slate-400 text-right pr-6">Adherence</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {BIS_CLAUSES.map((item, idx) => (
                      <TableRow key={idx} className="hover:bg-slate-800/40 border-border/60 transition-colors">
                        <TableCell className="font-mono text-xs sm:text-sm font-bold text-primary py-4 pl-6">
                          {item.clause}
                        </TableCell>
                        <TableCell className="text-xs sm:text-sm text-white font-medium">
                          {item.title}
                        </TableCell>
                        <TableCell className="text-right pr-6">
                          <Badge variant="outline" className="text-xs uppercase font-mono font-bold text-emerald-400 bg-emerald-500/15 border-emerald-500/30 px-2.5 py-0.5">
                            {item.score}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>

            {/* Exception Reporting & Overdue Assets */}
            <Card className="border border-border/80 bg-card/90 rounded-2xl shadow-md overflow-hidden">
              <CardHeader className="p-5 border-b border-border/60">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-base font-bold text-red-400 flex items-center gap-2 font-headline">
                      <AlertTriangle className="h-5 w-5 text-red-500 shrink-0" /> Non-Compliance & Exception Reports
                    </CardTitle>
                    <CardDescription className="text-xs text-slate-400">Assets requiring immediate field remediation.</CardDescription>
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
                          🎉 No active exceptions or overdue assets! Full compliance achieved.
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
                            Monthly Inspection Overdue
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
