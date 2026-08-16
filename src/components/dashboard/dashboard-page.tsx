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
  LayoutDashboard
} from "lucide-react";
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
  const { filteredAssets, filteredInspections, filteredMaintenance, filteredHydroTests, certificates, sites, selectedSite } = useLocalStore();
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
    <div className="space-y-6">
      {/* Top Header & Main Module Navigation Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-headline tracking-tight text-foreground flex items-center gap-2.5">
            <LayoutDashboard className="h-6 w-6 text-primary" />
            Facility Operations & Safety Command Center
          </h1>
          <p className="text-xs text-muted-foreground">
            Unified monitoring across Fire Protection, Electrical & Mechanical (E&M), Utilities & Parking, HVAC, Security, and Housekeeping.
          </p>
        </div>

        <Badge variant="outline" className="text-xs font-mono px-3 py-1 bg-primary/10 text-primary border-primary/30 w-fit">
          Live Telemetry • Multi-Site Feed
        </Badge>
      </div>

      {/* Main Operational Modules Switcher Tabs */}
      <Tabs value={activeMainTab} onValueChange={setActiveMainTab} className="w-full space-y-4">
        <div className="overflow-x-auto pb-1">
          <TabsList className="flex w-max lg:w-full h-auto p-1 bg-card border">
            <TabsTrigger value="analytics" className="text-xs py-2 gap-1.5 font-semibold">
              <BarChart3 className="h-4 w-4 text-primary" />
              <span>Safety & Power BI</span>
            </TabsTrigger>
            <TabsTrigger value="eandm" className="text-xs py-2 gap-1.5 font-semibold">
              <Zap className="h-4 w-4 text-amber-400" />
              <span>E & M</span>
            </TabsTrigger>
            <TabsTrigger value="utilities" className="text-xs py-2 gap-1.5 font-semibold">
              <Car className="h-4 w-4 text-blue-400" />
              <span>Utilities & Parking</span>
            </TabsTrigger>
            <TabsTrigger value="hvac" className="text-xs py-2 gap-1.5 font-semibold">
              <Thermometer className="h-4 w-4 text-cyan-400" />
              <span>HVAC</span>
            </TabsTrigger>
            <TabsTrigger value="security" className="text-xs py-2 gap-1.5 font-semibold">
              <Shield className="h-4 w-4 text-purple-400" />
              <span>Security</span>
            </TabsTrigger>
            <TabsTrigger value="housekeeping" className="text-xs py-2 gap-1.5 font-semibold">
              <Home className="h-4 w-4 text-emerald-400" />
              <span>Housekeeping</span>
            </TabsTrigger>
            <TabsTrigger value="admin" className="text-xs py-2 gap-1.5 font-semibold">
              <ClipboardList className="h-4 w-4 text-orange-400" />
              <span>General Admin</span>
            </TabsTrigger>
            <TabsTrigger value="fire" className="text-xs py-2 gap-1.5 font-semibold">
              <Flame className="h-4 w-4 text-red-500" />
              <span>Fire Systems</span>
            </TabsTrigger>
          </TabsList>
        </div>

        {/* 1. SAFETY & POWER BI ANALYTICS (6 VIEWS) */}
        <TabsContent value="analytics" className="space-y-4">
          <Tabs value={activeDashboard} onValueChange={setActiveDashboard} className="w-full space-y-4">
            <TabsList className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 w-full h-auto p-1 bg-muted/40 border">
              <TabsTrigger value="executive" className="text-xs py-1.5">
                📊 Executive View
              </TabsTrigger>
              <TabsTrigger value="site" className="text-xs py-1.5">
                🏢 Site & Building
              </TabsTrigger>
              <TabsTrigger value="inspection" className="text-xs py-1.5">
                🔍 Inspections
              </TabsTrigger>
              <TabsTrigger value="maintenance" className="text-xs py-1.5">
                🔧 Maintenance AMC
              </TabsTrigger>
              <TabsTrigger value="hydro" className="text-xs py-1.5">
                💧 Hydrostatic Test
              </TabsTrigger>
              <TabsTrigger value="audit" className="text-xs py-1.5">
                📋 Audit Readiness
              </TabsTrigger>
            </TabsList>

            {/* EXECUTIVE DASHBOARD */}
            <TabsContent value="executive" className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <Card className="p-4 bg-card/60 backdrop-blur-xs border shadow-xs">
                  <span className="text-xs text-muted-foreground font-medium">Total Registered Assets</span>
                  <p className="text-3xl font-extrabold text-foreground mt-1 font-headline">{totalAssets}</p>
                  <span className="text-[10px] text-muted-foreground">Active in registry</span>
                </Card>

                <Card className="p-4 bg-card/60 backdrop-blur-xs border shadow-xs">
                  <span className="text-xs text-muted-foreground font-medium">Overall Compliance %</span>
                  <p className="text-3xl font-extrabold text-emerald-400 mt-1 font-headline">{compliancePercentage}%</p>
                  <span className="text-[10px] text-emerald-500 font-medium">BIS IS 2190 benchmark</span>
                </Card>

                <Card className="p-4 bg-card/60 backdrop-blur-xs border shadow-xs">
                  <span className="text-xs text-muted-foreground font-medium">Overdue Assets</span>
                  <p className="text-3xl font-extrabold text-red-400 mt-1 font-headline">{overdueInspections}</p>
                  <span className="text-[10px] text-red-400/80 font-medium">Requires immediate action</span>
                </Card>

                <Card className="p-4 bg-card/60 backdrop-blur-xs border shadow-xs">
                  <span className="text-xs text-muted-foreground font-medium">Facility Safety Risk Score</span>
                  <p className="text-3xl font-extrabold text-blue-400 mt-1 font-headline">9.4/10</p>
                  <span className="text-[10px] text-blue-400/80 font-medium">Low risk rating</span>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <Card className="p-5 border bg-card/60 shadow-xs">
                  <CardTitle className="text-sm font-bold mb-1">Monthly Compliance & Inspection Velocity</CardTitle>
                  <CardDescription className="text-xs mb-4">Tracking monthly statutory inspection coverage.</CardDescription>
                  <div className="h-56 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={MONTHLY_TREND} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="execGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                        <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                        <YAxis domain={[70, 100]} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                        <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }} />
                        <Area type="monotone" dataKey="compliance" stroke="#3b82f6" strokeWidth={2.5} fill="url(#execGrad)" name="Compliance %" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </Card>

                <Card className="p-5 border bg-card/60 shadow-xs">
                  <CardTitle className="text-sm font-bold mb-1">Extinguisher Hazard Class Distribution</CardTitle>
                  <CardDescription className="text-xs mb-4">Breakdown by ABC, CO2, Foam, Clean Agent & Wet Chem.</CardDescription>
                  <div className="h-56 w-full flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={assetTypeData}
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={80}
                          paddingAngle={4}
                          dataKey="value"
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        >
                          {assetTypeData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </Card>
              </div>
            </TabsContent>

            {/* SITE & BUILDING DASHBOARD */}
            <TabsContent value="site" className="space-y-4">
              <Card className="p-5 border bg-card/60 shadow-xs">
                <CardTitle className="text-sm font-bold mb-1">Multi-Site Compliance Index</CardTitle>
                <CardDescription className="text-xs mb-4">Statutory score across Bangalore, Mumbai, Delhi, and Hyderabad.</CardDescription>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={siteComplianceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                      <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                      <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }} />
                      <Bar dataKey="compliance" fill="#10b981" radius={[6, 6, 0, 0]} name="Compliance %" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </TabsContent>

            {/* INSPECTION DASHBOARD */}
            <TabsContent value="inspection" className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <Card className="p-4 border bg-card/60">
                  <span className="text-xs text-muted-foreground">Total Completed</span>
                  <p className="text-2xl font-bold text-foreground mt-1">{filteredInspections.length}</p>
                </Card>
                <Card className="p-4 border bg-card/60">
                  <span className="text-xs text-muted-foreground">Pass Rate</span>
                  <p className="text-2xl font-bold text-emerald-400 mt-1">100%</p>
                </Card>
                <Card className="p-4 border bg-card/60">
                  <span className="text-xs text-muted-foreground">Pending Approvals</span>
                  <p className="text-2xl font-bold text-amber-400 mt-1">
                    {filteredInspections.filter(i => i.status === "submitted").length}
                  </p>
                </Card>
                <Card className="p-4 border bg-card/60">
                  <span className="text-xs text-muted-foreground">Defects Found</span>
                  <p className="text-2xl font-bold text-blue-400 mt-1">0 Critical</p>
                </Card>
              </div>
            </TabsContent>

            {/* MAINTENANCE DASHBOARD */}
            <TabsContent value="maintenance" className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <Card className="p-4 border bg-card/60">
                  <span className="text-xs text-muted-foreground">Total Service Spend</span>
                  <p className="text-2xl font-bold text-green-400 mt-1 font-mono">₹{totalSpend.toLocaleString("en-IN")}</p>
                </Card>
                <Card className="p-4 border bg-card/60">
                  <span className="text-xs text-muted-foreground">Due for Service</span>
                  <p className="text-2xl font-bold text-amber-400 mt-1">1 Asset</p>
                </Card>
                <Card className="p-4 border bg-card/60">
                  <span className="text-xs text-muted-foreground">Vendor Performance</span>
                  <p className="text-2xl font-bold text-emerald-400 mt-1">98.5%</p>
                </Card>
                <Card className="p-4 border bg-card/60">
                  <span className="text-xs text-muted-foreground">Active Work Orders</span>
                  <p className="text-2xl font-bold text-foreground mt-1">{filteredMaintenance.length}</p>
                </Card>
              </div>
            </TabsContent>

            {/* HYDRO TEST DASHBOARD */}
            <TabsContent value="hydro" className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <Card className="p-4 border bg-card/60">
                  <span className="text-xs text-muted-foreground">Certified Hydro Tests</span>
                  <p className="text-2xl font-bold text-cyan-400 mt-1">{filteredHydroTests.length}</p>
                </Card>
                <Card className="p-4 border bg-card/60">
                  <span className="text-xs text-muted-foreground">Volumetric Stretch Pass Rate</span>
                  <p className="text-2xl font-bold text-emerald-400 mt-1">100%</p>
                </Card>
                <Card className="p-4 border bg-card/60">
                  <span className="text-xs text-muted-foreground">5-Year Overdue Cylinders</span>
                  <p className="text-2xl font-bold text-red-400 mt-1">1 Cylinder</p>
                </Card>
              </div>
            </TabsContent>

            {/* AUDIT READINESS DASHBOARD */}
            <TabsContent value="audit" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="p-5 border bg-card/60">
                  <span className="text-xs font-bold text-muted-foreground uppercase">Audit Readiness Score</span>
                  <h3 className="text-4xl font-extrabold text-foreground mt-2">{compliancePercentage}%</h3>
                  <p className="text-xs text-emerald-400 mt-1 font-medium">Ready for Statutory BIS Inspection</p>
                </Card>
                <Card className="p-5 border bg-card/60">
                  <span className="text-xs font-bold text-muted-foreground uppercase">Missing Inspection Records</span>
                  <h3 className="text-4xl font-extrabold text-emerald-400 mt-2">0</h3>
                  <p className="text-xs text-muted-foreground mt-1">100% logs accounted for</p>
                </Card>
                <Card className="p-5 border bg-card/60">
                  <span className="text-xs font-bold text-muted-foreground uppercase">Missing Certificates</span>
                  <h3 className="text-4xl font-extrabold text-emerald-400 mt-2">0</h3>
                  <p className="text-xs text-muted-foreground mt-1">All certificates signed & archived</p>
                </Card>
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
