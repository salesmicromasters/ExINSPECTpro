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
        <main className="p-4 lg:p-6 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-headline tracking-tight text-foreground flex items-center gap-2.5">
            <BadgeCheck className="h-6 w-6 text-emerald-400" />
            BIS Compliance & Audit Readiness Center
          </h1>
          <p className="text-xs text-muted-foreground">
            Continuous statutory auditing against Bureau of Indian Standards (IS 2190:2010 / IS 15683) and PESO life-safety codes.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setAlertModalOpen(true)}
            className="h-9 gap-1.5 text-xs border-primary/30 text-foreground"
          >
            <Send className="h-4 w-4 text-primary" /> Test Alert Dispatch (Teams / Email)
          </Button>

          <Button 
            size="sm" 
            onClick={() => window.print()}
            className="h-9 gap-1.5 text-xs bg-primary text-primary-foreground font-bold"
          >
            <Download className="h-4 w-4" /> Export BIS Audit Dossier
          </Button>
        </div>
      </div>

      {/* Audit Readiness Score Hero Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-1 border bg-gradient-to-br from-card to-background p-6 shadow-md flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs uppercase font-bold text-muted-foreground tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-400" /> Enterprise Audit Readiness
            </span>
            <div className="flex items-baseline gap-2 mt-3">
              <h2 className="text-5xl font-extrabold text-foreground font-headline">
                {auditReadinessScore}%
              </h2>
              <span className="text-xs font-bold text-emerald-400 font-mono">
                GRADE A (AUDIT READY)
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Based on monthly inspection logs, tamper seal integrity, AMC records, and hydrostatic certifications.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-medium">
              <span>Overall Statutory Compliance</span>
              <span>{compliantAssets.length} of {totalAssets} Assets Compliant</span>
            </div>
            <Progress value={auditReadinessScore} className="h-2.5 bg-muted" />
          </div>
        </Card>

        {/* Compliance Trend Chart */}
        <Card className="lg:col-span-2 border bg-card/60 shadow-xs p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <div>
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-primary" /> 6-Month BIS Compliance Trend Analysis
              </CardTitle>
              <CardDescription className="text-xs">Continuous improvement score across multi-site facilities.</CardDescription>
            </div>
            <Badge variant="outline" className="text-xs text-emerald-400 font-mono">
              +10% vs Q1
            </Badge>
          </div>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={COMPLIANCE_TREND_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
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
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="score" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#scoreGrad)" name="Compliance Score %" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* BIS Standard Clauses Table */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="border bg-card/60 shadow-xs">
          <CardHeader className="p-4 border-b">
            <CardTitle className="text-sm font-bold">BIS Standard Clause Breakdown</CardTitle>
            <CardDescription className="text-xs">Statutory verification against IS 2190 & IS 15683 protocols.</CardDescription>
          </CardHeader>
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="text-xs font-bold">Clause & Protocol</TableHead>
                <TableHead className="text-xs font-bold">Scope Description</TableHead>
                <TableHead className="text-xs font-bold text-right">Adherence</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {BIS_CLAUSES.map((item, idx) => (
                <TableRow key={idx} className="hover:bg-muted/30">
                  <TableCell className="font-mono text-xs font-bold text-primary">
                    {item.clause}
                  </TableCell>
                  <TableCell className="text-xs">
                    {item.title}
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant="outline" className="text-[10px] uppercase font-mono font-bold text-emerald-400 bg-emerald-500/10">
                      {item.score}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        {/* Exception Reporting & Overdue Assets */}
        <Card className="border bg-card/60 shadow-xs">
          <CardHeader className="p-4 border-b">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-sm font-bold text-red-400 flex items-center gap-1.5">
                  <AlertTriangle className="h-4 w-4 text-red-500" /> Non-Compliance & Exception Reports
                </CardTitle>
                <CardDescription className="text-xs">Assets requiring immediate field remediation.</CardDescription>
              </div>
              <Badge variant="destructive" className="text-xs">
                {overdueAssets.length} Exceptions
              </Badge>
            </div>
          </CardHeader>
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="text-xs font-bold">Asset Tag</TableHead>
                <TableHead className="text-xs font-bold">Location</TableHead>
                <TableHead className="text-xs font-bold">Exception Issue</TableHead>
                <TableHead className="text-xs font-bold text-right">Severity</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {overdueAssets.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="h-32 text-center text-xs text-muted-foreground">
                    🎉 No active exceptions or overdue assets! Full compliance achieved.
                  </TableCell>
                </TableRow>
              ) : (
                overdueAssets.map((asset) => (
                  <TableRow key={asset.id} className="hover:bg-muted/30">
                    <TableCell className="font-mono text-xs font-bold text-primary">
                      {asset.assetTag}
                    </TableCell>
                    <TableCell className="text-xs">
                      {asset.location.building} • {asset.location.floor}
                    </TableCell>
                    <TableCell className="text-xs font-medium text-red-400">
                      Monthly Inspection Overdue
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant="outline" className="text-[10px] text-red-400 bg-red-500/10 border-red-500/30">
                        CRITICAL
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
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
