"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { 
  BarChart3, 
  Building2, 
  CheckCircle2, 
  Wrench, 
  Activity, 
  History, 
  ShieldCheck, 
  AlertTriangle, 
  Flame, 
  TrendingUp, 
  Layers, 
  Award,
  IndianRupee,
  Clock,
  Car,
  Home,
  Shield,
  ClipboardList,
  Thermometer,
  Zap,
  LayoutDashboard,
  Sparkles,
  AlertOctagon,
  FileText
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useLocalStore } from "@/lib/store";
import { useRole } from "@/context/role-context";
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  PieChart, 
  Pie, 
  Cell, 
  AreaChart, 
  Area 
} from "recharts";

// Operational Module Components
import { EAndMTab } from "./e-and-m-tab";
import { UtilitiesTab } from "./utilities-tab";
import { HVACTab } from "./hvac-tab";
import { SecurityTab } from "./security-tab";
import { HousekeepingTab } from "./housekeeping-tab";
import { GeneralAdminTab } from "./general-admin-tab";
import { FireProtectionTab } from "./fire-protection-tab";
import { DragScrollContainer } from "@/components/ui/drag-scroll-container";

const MONTHLY_TREND = [
  { month: "Jan", compliance: 88, inspections: 40 },
  { month: "Feb", compliance: 90, inspections: 42 },
  { month: "Mar", compliance: 89, inspections: 45 },
  { month: "Apr", compliance: 92, inspections: 48 },
  { month: "May", compliance: 94, inspections: 50 },
  { month: "Jun", compliance: 91, inspections: 47 },
  { month: "Jul", compliance: 95, inspections: 52 },
  { month: "Aug", compliance: 98, inspections: 55 },
];

const COLORS = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6", "#06b6d4"];

export function DashboardPage() {
  const { filteredAssets, filteredInspections, filteredMaintenance, filteredHydroTests, certificates, sites, selectedSite, activeJurisdiction } = useLocalStore();
  const { currentRole } = useRole();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");

  const [activeMainTab, setActiveMainTab] = useState<string>(tabParam || "analytics");
  const [activeDashboard, setActiveDashboard] = useState<string>("executive");

  useEffect(() => {
    if (tabParam) {
      setActiveMainTab(tabParam);
    }
  }, [tabParam]);

  // Asset type distribution
  const assetTypeData = useMemo(() => {
    const counts: Record<string, number> = {};
    filteredAssets.forEach(a => {
      counts[a.type] = (counts[a.type] || 0) + 1;
    });
    return Object.keys(counts).map(key => ({
      name: key.replace("_", " ").toUpperCase(),
      value: counts[key]
    }));
  }, [filteredAssets]);

  // Site Compliance breakdown
  const siteComplianceData = useMemo(() => {
    return sites.map(s => {
      const siteAssets = filteredAssets.filter(a => a.location.siteId === s.id);
      const activeCount = siteAssets.filter(a => a.status === "active").length;
      const rate = siteAssets.length > 0 ? Math.round((activeCount / siteAssets.length) * 100) : 95;
      return {
        name: s.code,
        fullName: s.name,
        compliance: rate,
        total: siteAssets.length
      };
    });
  }, [sites, filteredAssets]);

  const totalAssets = filteredAssets.length;
  const compliantAssets = filteredAssets.filter(a => a.status === "active").length;
  const overdueInspections = filteredAssets.filter(a => a.status === "needs_inspection").length;
  const compliancePercentage = totalAssets > 0 ? Math.round((compliantAssets / totalAssets) * 100) : 96;
  const totalSpend = filteredMaintenance.reduce((sum, m) => sum + (m.serviceCost || 0), 0);

  return (
    <div className="space-y-5 lg:space-y-8 w-full min-w-0 max-w-full overflow-x-hidden">
      {/* Apple / Stripe Keynote Hero Command Banner */}
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-b from-white/[0.06] via-white/[0.02] to-transparent border border-white/[0.08] p-4 sm:p-6 lg:p-8 backdrop-blur-2xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)]">
        {/* Subtle Ambient Radial Lighting */}
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-60 sm:w-96 h-60 sm:h-96 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-12 w-48 sm:w-80 h-48 sm:h-80 rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6">
          <div className="space-y-2 sm:space-y-2.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="apple-pill bg-emerald-500/10 border-emerald-500/25 text-emerald-300 text-[11px] sm:text-xs">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                {activeJurisdiction.flagEmoji} {activeJurisdiction.country} • {activeJurisdiction.ahj.code} ({activeJurisdiction.primaryStandardCode})
              </span>
              <span className="apple-pill text-slate-300 text-[11px] sm:text-xs">
                Persona: <strong className="text-white ml-1">{currentRole}</strong>
              </span>
            </div>

            <h1 className="text-xl sm:text-3xl lg:text-4xl xl:text-5xl font-black font-headline tracking-tight stripe-gradient-text leading-tight">
              Facility Operations & Safety Matrix
            </h1>
            <p className="text-xs sm:text-sm lg:text-base text-slate-300 leading-relaxed max-w-2xl font-body">
              Unified real-time telemetry across Fire Protection, E&M Infrastructure, Utilities & Parking, HVAC, Security, and Housekeeping.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            <Button 
              variant="outline" 
              className="h-9 sm:h-10 px-3 sm:px-4 text-xs sm:text-sm font-semibold rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border-white/[0.1] text-slate-200 shadow-xs backdrop-blur-md justify-center w-full sm:w-auto"
              onClick={() => window.print()}
            >
              <FileText className="h-4 w-4 mr-2 text-primary shrink-0" />
              Executive PDF Report
            </Button>
            {currentRole === "technician" ? (
              <Button 
                className="h-9 sm:h-10 px-3 sm:px-4 text-xs sm:text-sm font-bold rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-md shadow-blue-500/20 justify-center w-full sm:w-auto"
                onClick={() => setActiveMainTab("fire")}
              >
                <Flame className="h-4 w-4 mr-2 shrink-0" />
                Launch Inspection Form
              </Button>
            ) : (
              <Button 
                className="h-9 sm:h-10 px-3 sm:px-4 text-xs sm:text-sm font-bold rounded-xl bg-white/[0.08] hover:bg-white/[0.12] border border-white/[0.1] text-white shadow-xs justify-center w-full sm:w-auto"
                onClick={() => setActiveMainTab("fire")}
              >
                <Flame className="h-4 w-4 mr-2 text-red-400 shrink-0" />
                View Fire Protection Logs
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Main Operational Modules Switcher Tabs with Mouse Drag Scroll */}
      <Tabs value={activeMainTab} onValueChange={setActiveMainTab} className="w-full min-w-0 max-w-full space-y-5 lg:space-y-6">
        <DragScrollContainer className="pb-1.5 -mx-1 px-1">
          <TabsList className="flex w-max xl:w-full h-auto p-1.5 bg-white/[0.03] border border-white/[0.08] rounded-2xl backdrop-blur-xl shadow-md gap-1.5">
            <TabsTrigger value="analytics" className="text-xs sm:text-sm py-2 px-3 sm:py-2.5 sm:px-4 gap-1.5 sm:gap-2 font-semibold rounded-xl data-[state=active]:bg-white/[0.1] data-[state=active]:text-white data-[state=active]:shadow-xs data-[state=active]:border data-[state=active]:border-white/20 transition-all shrink-0">
              <BarChart3 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-blue-400" />
              <span>Safety & BI</span>
            </TabsTrigger>
            <TabsTrigger value="eandm" className="text-xs sm:text-sm py-2 px-3 sm:py-2.5 sm:px-4 gap-1.5 sm:gap-2 font-semibold rounded-xl data-[state=active]:bg-amber-500/20 data-[state=active]:text-amber-300 data-[state=active]:border data-[state=active]:border-amber-500/30 transition-all shrink-0">
              <Zap className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-400" />
              <span>E & M</span>
            </TabsTrigger>
            <TabsTrigger value="utilities" className="text-xs sm:text-sm py-2 px-3 sm:py-2.5 sm:px-4 gap-1.5 sm:gap-2 font-semibold rounded-xl data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-300 data-[state=active]:border data-[state=active]:border-blue-500/30 transition-all shrink-0">
              <Car className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-blue-400" />
              <span>Utilities</span>
            </TabsTrigger>
            <TabsTrigger value="hvac" className="text-xs sm:text-sm py-2 px-3 sm:py-2.5 sm:px-4 gap-1.5 sm:gap-2 font-semibold rounded-xl data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-300 data-[state=active]:border data-[state=active]:border-cyan-500/30 transition-all shrink-0">
              <Thermometer className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-cyan-400" />
              <span>HVAC</span>
            </TabsTrigger>
            <TabsTrigger value="security" className="text-xs sm:text-sm py-2 px-3 sm:py-2.5 sm:px-4 gap-1.5 sm:gap-2 font-semibold rounded-xl data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-300 data-[state=active]:border data-[state=active]:border-purple-500/30 transition-all shrink-0">
              <Shield className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-purple-400" />
              <span>Security</span>
            </TabsTrigger>
            <TabsTrigger value="housekeeping" className="text-xs sm:text-sm py-2 px-3 sm:py-2.5 sm:px-4 gap-1.5 sm:gap-2 font-semibold rounded-xl data-[state=active]:bg-emerald-500/20 data-[state=active]:text-emerald-300 data-[state=active]:border data-[state=active]:border-emerald-500/30 transition-all shrink-0">
              <Home className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-emerald-400" />
              <span>Housekeeping</span>
            </TabsTrigger>
            <TabsTrigger value="admin" className="text-xs sm:text-sm py-2 px-3 sm:py-2.5 sm:px-4 gap-1.5 sm:gap-2 font-semibold rounded-xl data-[state=active]:bg-orange-500/20 data-[state=active]:text-orange-300 data-[state=active]:border data-[state=active]:border-orange-500/30 transition-all shrink-0">
              <ClipboardList className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-orange-400" />
              <span>Admin</span>
            </TabsTrigger>
            <TabsTrigger value="fire" className="text-xs sm:text-sm py-2 px-3 sm:py-2.5 sm:px-4 gap-1.5 sm:gap-2 font-semibold rounded-xl data-[state=active]:bg-red-500/20 data-[state=active]:text-red-300 data-[state=active]:border data-[state=active]:border-red-500/30 transition-all shrink-0">
              <Flame className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-red-400" />
              <span>Fire Systems</span>
            </TabsTrigger>
          </TabsList>
        </DragScrollContainer>

        {/* 1. SAFETY & POWER BI ANALYTICS (6 VIEWS) */}
        <TabsContent value="analytics" className="space-y-5 lg:space-y-6 w-full min-w-0 max-w-full">
          <Tabs value={activeDashboard} onValueChange={setActiveDashboard} className="w-full min-w-0 max-w-full space-y-5 lg:space-y-6">
            <div className="overflow-x-auto pb-1.5 no-scrollbar w-full max-w-full">
              <TabsList className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 w-full min-w-[280px] h-auto p-1.5 bg-white/[0.02] border border-white/[0.06] rounded-2xl backdrop-blur-xl gap-1">
                <TabsTrigger value="executive" className="text-[11px] sm:text-xs md:text-sm py-2 font-medium rounded-xl data-[state=active]:bg-white/[0.08] data-[state=active]:text-white">
                  📊 Executive View
                </TabsTrigger>
                <TabsTrigger value="site" className="text-[11px] sm:text-xs md:text-sm py-2 font-medium rounded-xl data-[state=active]:bg-white/[0.08] data-[state=active]:text-white">
                  🏢 Site & Building
                </TabsTrigger>
                <TabsTrigger value="inspection" className="text-[11px] sm:text-xs md:text-sm py-2 font-medium rounded-xl data-[state=active]:bg-white/[0.08] data-[state=active]:text-white">
                  🔍 Inspections
                </TabsTrigger>
                <TabsTrigger value="maintenance" className="text-[11px] sm:text-xs md:text-sm py-2 font-medium rounded-xl data-[state=active]:bg-white/[0.08] data-[state=active]:text-white">
                  🔧 Maintenance
                </TabsTrigger>
                <TabsTrigger value="hydro" className="text-[11px] sm:text-xs md:text-sm py-2 font-medium rounded-xl data-[state=active]:bg-white/[0.08] data-[state=active]:text-white">
                  💧 Hydro Test
                </TabsTrigger>
                <TabsTrigger value="audit" className="text-[11px] sm:text-xs md:text-sm py-2 font-medium rounded-xl data-[state=active]:bg-white/[0.08] data-[state=active]:text-white">
                  📋 Audit Score
                </TabsTrigger>
              </TabsList>
            </div>

            {/* EXECUTIVE DASHBOARD */}
            <TabsContent value="executive" className="space-y-5 lg:space-y-6">
              {/* Apple/Stripe 4 Floating KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
                {/* Total Registered Assets */}
                <div className="stat-card-glow p-4 sm:p-6 rounded-2xl sm:rounded-3xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Registered Assets</span>
                    <div className="icon-tile-blue h-9 w-9 sm:h-10 sm:w-10">
                      <Building2 className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                  </div>
                  <div className="mt-3 sm:mt-4 flex items-baseline justify-between">
                    <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-headline tracking-tight tabular-nums">{totalAssets}</p>
                    <span className="text-[11px] sm:text-xs font-semibold text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded-full">
                      +4.2% MoM
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-2.5 sm:mt-3 pt-2.5 sm:pt-3 border-t border-white/[0.06]">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400 shrink-0" />
                    <span className="text-[11px] sm:text-xs text-slate-400 truncate">Active across 4 multi-site zones</span>
                  </div>
                </div>

                {/* Overall Compliance */}
                <div className="stat-card-glow p-4 sm:p-6 rounded-2xl sm:rounded-3xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Statutory Compliance</span>
                    <div className="icon-tile-emerald h-9 w-9 sm:h-10 sm:w-10">
                      <ShieldCheck className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                  </div>
                  <div className="mt-3 sm:mt-4 flex items-baseline justify-between">
                    <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-emerald-400 font-headline tracking-tight tabular-nums">{compliancePercentage}%</p>
                    <span className="text-[11px] sm:text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                      Grade A
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-2.5 sm:mt-3 pt-2.5 sm:pt-3 border-t border-white/[0.06]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                    <span className="text-[11px] sm:text-xs text-emerald-400 font-medium truncate">BIS IS 2190 statutory certified</span>
                  </div>
                </div>

                {/* Overdue Action Items */}
                <div className="stat-card-glow p-4 sm:p-6 rounded-2xl sm:rounded-3xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Overdue Actions</span>
                    <div className="icon-tile-red h-9 w-9 sm:h-10 sm:w-10">
                      <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                  </div>
                  <div className="mt-3 sm:mt-4 flex items-baseline justify-between">
                    <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-red-400 font-headline tracking-tight tabular-nums">{overdueInspections}</p>
                    <span className="text-[11px] sm:text-xs font-semibold text-red-400 bg-red-500/10 border border-red-500/20 px-2 py-0.5 rounded-full">
                      Pending
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-2.5 sm:mt-3 pt-2.5 sm:pt-3 border-t border-white/[0.06]">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-400 shrink-0" />
                    <span className="text-[11px] sm:text-xs text-slate-400 truncate">Scheduled for technician dispatch</span>
                  </div>
                </div>

                {/* Enterprise Safety Score */}
                <div className="stat-card-glow p-4 sm:p-6 rounded-2xl sm:rounded-3xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Risk Rating</span>
                    <div className="icon-tile-purple h-9 w-9 sm:h-10 sm:w-10">
                      <Sparkles className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                  </div>
                  <div className="mt-3 sm:mt-4 flex items-baseline justify-between">
                    <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-purple-300 font-headline tracking-tight tabular-nums">9.4<span className="text-lg sm:text-xl text-slate-500 font-normal">/10</span></p>
                    <span className="text-[11px] sm:text-xs font-semibold text-purple-300 bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded-full">
                      Minimal Risk
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-2.5 sm:mt-3 pt-2.5 sm:pt-3 border-t border-white/[0.06]">
                    <span className="h-1.5 w-1.5 rounded-full bg-purple-400 shrink-0" />
                    <span className="text-[11px] sm:text-xs text-purple-300 font-medium truncate">Top quartile enterprise health</span>
                  </div>
                </div>
              </div>

              {/* Stripe-style Interactive Analytics Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
                <div className="apple-card p-4 sm:p-6 lg:p-7 rounded-2xl sm:rounded-3xl">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-sm sm:text-base lg:text-lg font-bold text-white font-headline">Monthly Compliance Velocity</h3>
                      <p className="text-xs sm:text-sm text-slate-400 mt-0.5">Statutory inspection coverage across all registered sites.</p>
                    </div>
                    <span className="apple-pill text-blue-400 text-xs hidden xs:inline-flex">
                      8 Months
                    </span>
                  </div>
                  <div className="h-56 sm:h-64 md:h-72 w-full pt-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={MONTHLY_TREND} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                        <defs>
                          <linearGradient id="execGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.35}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.5} />
                        <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#8e9eb5' }} axisLine={false} tickLine={false} />
                        <YAxis domain={[70, 100]} tick={{ fontSize: 11, fill: '#8e9eb5' }} axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{ backgroundColor: '#0b0e17', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '16px', fontSize: '13px', color: '#f8fafc', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.5)' }} />
                        <Area type="monotone" dataKey="compliance" stroke="#3b82f6" strokeWidth={2.5} fill="url(#execGrad)" name="Compliance %" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="apple-card p-4 sm:p-6 lg:p-7 rounded-2xl sm:rounded-3xl">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-sm sm:text-base lg:text-lg font-bold text-white font-headline">Extinguisher Classification</h3>
                      <p className="text-xs sm:text-sm text-slate-400 mt-0.5">Asset distribution by hazard classification under BIS IS 2190.</p>
                    </div>
                    <span className="apple-pill text-orange-400 text-xs hidden xs:inline-flex">
                      5 Classes
                    </span>
                  </div>
                  <div className="h-56 sm:h-64 md:h-72 w-full flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={assetTypeData}
                          cx="50%"
                          cy="50%"
                          innerRadius={45}
                          outerRadius={75}
                          paddingAngle={4}
                          dataKey="value"
                        >
                          {assetTypeData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: '#0b0e17', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '16px', fontSize: '13px', color: '#f8fafc' }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2 pt-2 border-t border-white/[0.06]">
                    {assetTypeData.map((entry, index) => (
                      <span key={entry.name} className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs text-slate-300">
                        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                        {entry.name} ({entry.value})
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* SITE & BUILDING DASHBOARD */}
            <TabsContent value="site" className="space-y-6">
              <div className="apple-card p-6 lg:p-7 rounded-3xl">
                <div className="mb-4">
                  <h3 className="text-base sm:text-lg font-bold text-white font-headline">Multi-Site Compliance Index</h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-0.5">Statutory readiness scores across Bangalore, Mumbai, Delhi, and Hyderabad sites.</p>
                </div>
                <div className="h-72 w-full pt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={siteComplianceData} margin={{ top: 10, right: 15, left: -15, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.5} />
                      <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#8e9eb5' }} axisLine={false} tickLine={false} />
                      <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#8e9eb5' }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ backgroundColor: '#0b0e17', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '16px', fontSize: '13px', color: '#f8fafc' }} />
                      <Bar dataKey="compliance" fill="#10b981" radius={[8, 8, 0, 0]} name="Compliance %" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </TabsContent>

            {/* INSPECTION DASHBOARD */}
            <TabsContent value="inspection" className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="stat-card-glow p-6 rounded-3xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Completed</span>
                    <div className="icon-tile-blue h-10 w-10">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                  </div>
                  <p className="text-3xl font-extrabold text-white mt-3 font-headline tabular-nums">{filteredInspections.length}</p>
                </div>
                <div className="stat-card-glow p-6 rounded-3xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Pass Rate</span>
                    <div className="icon-tile-emerald h-10 w-10">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                  </div>
                  <p className="text-3xl font-extrabold text-emerald-400 mt-3 font-headline tabular-nums">100%</p>
                </div>
                <div className="stat-card-glow p-6 rounded-3xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Pending Sign-off</span>
                    <div className="icon-tile-amber h-10 w-10">
                      <Clock className="h-5 w-5" />
                    </div>
                  </div>
                  <p className="text-3xl font-extrabold text-amber-400 mt-3 font-headline tabular-nums">
                    {filteredInspections.filter(i => i.status === "submitted").length}
                  </p>
                </div>
                <div className="stat-card-glow p-6 rounded-3xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Critical Defects</span>
                    <div className="icon-tile-cyan h-10 w-10">
                      <AlertOctagon className="h-5 w-5" />
                    </div>
                  </div>
                  <p className="text-3xl font-extrabold text-cyan-300 mt-3 font-headline">0 Critical</p>
                </div>
              </div>
            </TabsContent>

            {/* MAINTENANCE DASHBOARD */}
            <TabsContent value="maintenance" className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="stat-card-glow p-6 rounded-3xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Service Spend</span>
                    <div className="icon-tile-emerald h-10 w-10">
                      <IndianRupee className="h-5 w-5" />
                    </div>
                  </div>
                  <p className="text-3xl font-extrabold text-emerald-400 mt-3 font-mono tabular-nums">₹{totalSpend.toLocaleString("en-IN")}</p>
                </div>
                <div className="stat-card-glow p-6 rounded-3xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Due for Service</span>
                    <div className="icon-tile-amber h-10 w-10">
                      <Clock className="h-5 w-5" />
                    </div>
                  </div>
                  <p className="text-3xl font-extrabold text-amber-400 mt-3 font-headline">1 Asset</p>
                </div>
                <div className="stat-card-glow p-6 rounded-3xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Vendor SLA Score</span>
                    <div className="icon-tile-blue h-10 w-10">
                      <Award className="h-5 w-5" />
                    </div>
                  </div>
                  <p className="text-3xl font-extrabold text-blue-400 mt-3 font-headline tabular-nums">98.5%</p>
                </div>
                <div className="stat-card-glow p-6 rounded-3xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Work Orders</span>
                    <div className="icon-tile-orange h-10 w-10">
                      <Wrench className="h-5 w-5" />
                    </div>
                  </div>
                  <p className="text-3xl font-extrabold text-white mt-3 font-headline tabular-nums">{filteredMaintenance.length}</p>
                </div>
              </div>
            </TabsContent>

            {/* HYDRO TEST DASHBOARD */}
            <TabsContent value="hydro" className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="stat-card-glow p-6 rounded-3xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Certified Tests</span>
                    <div className="icon-tile-cyan h-10 w-10">
                      <Activity className="h-5 w-5" />
                    </div>
                  </div>
                  <p className="text-3xl font-extrabold text-cyan-400 mt-3 font-headline tabular-nums">{filteredHydroTests.length}</p>
                </div>
                <div className="stat-card-glow p-6 rounded-3xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Stretch Pass Rate</span>
                    <div className="icon-tile-emerald h-10 w-10">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                  </div>
                  <p className="text-3xl font-extrabold text-emerald-400 mt-3 font-headline tabular-nums">100%</p>
                </div>
                <div className="stat-card-glow p-6 rounded-3xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">5-Year Overdue</span>
                    <div className="icon-tile-red h-10 w-10">
                      <AlertTriangle className="h-5 w-5" />
                    </div>
                  </div>
                  <p className="text-3xl font-extrabold text-red-400 mt-3 font-headline">1 Cylinder</p>
                </div>
              </div>
            </TabsContent>

            {/* AUDIT READINESS DASHBOARD */}
            <TabsContent value="audit" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="apple-card p-6 lg:p-7 rounded-3xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Audit Readiness Score</span>
                    <div className="icon-tile-emerald h-10 w-10">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="text-4xl font-extrabold text-white mt-4 font-headline tabular-nums">{compliancePercentage}%</h3>
                  <p className="text-sm text-emerald-400 mt-2 font-medium">Ready for Statutory BIS Inspection</p>
                </div>
                <div className="apple-card p-6 lg:p-7 rounded-3xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Missing Inspection Records</span>
                    <div className="icon-tile-blue h-10 w-10">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="text-4xl font-extrabold text-emerald-400 mt-4 font-headline tabular-nums">0</h3>
                  <p className="text-sm text-slate-400 mt-2">100% digital logs accounted for</p>
                </div>
                <div className="apple-card p-6 lg:p-7 rounded-3xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Missing Certificates</span>
                    <div className="icon-tile-purple h-10 w-10">
                      <Award className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="text-4xl font-extrabold text-emerald-400 mt-4 font-headline tabular-nums">0</h3>
                  <p className="text-sm text-slate-400 mt-2">All certificates signed & archived</p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </TabsContent>

        {/* 2. E & M TAB */}
        <TabsContent value="eandm" className="space-y-4">
          <EAndMTab />
        </TabsContent>

        {/* 3. UTILITIES & PARKING LOT TAB */}
        <TabsContent value="utilities" className="space-y-4">
          <UtilitiesTab />
        </TabsContent>

        {/* 4. HVAC TAB */}
        <TabsContent value="hvac" className="space-y-4">
          <HVACTab />
        </TabsContent>

        {/* 5. SECURITY TAB */}
        <TabsContent value="security" className="space-y-4">
          <SecurityTab />
        </TabsContent>

        {/* 6. HOUSEKEEPING TAB */}
        <TabsContent value="housekeeping" className="space-y-4">
          <HousekeepingTab />
        </TabsContent>

        {/* 7. GENERAL ADMIN TAB */}
        <TabsContent value="admin" className="space-y-4">
          <GeneralAdminTab />
        </TabsContent>

        {/* 8. FIRE PROTECTION TAB */}
        <TabsContent value="fire" className="space-y-4">
          <FireProtectionTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
