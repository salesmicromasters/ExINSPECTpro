"use client";

import { useState } from "react";
import { useModuleSettings, type ModuleSettings } from "@/context/module-settings-context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  Settings, 
  ShieldCheck, 
  Users, 
  Lock, 
  CheckCircle2, 
  XCircle, 
  Eye, 
  FileCheck2, 
  PenTool, 
  Layers,
  Sparkles
} from "lucide-react";
import { USER_ROLES, UserRole } from "@/lib/roles";
import { useRole } from "@/context/role-context";

const moduleLabels: Record<keyof ModuleSettings, string> = {
  generalAdmin: "General Administration & Reception",
  housekeeping: "Housekeeping & Facility Hygiene",
  security: "Security & Video Surveillance",
  fireProtection: "Fire Protection & Hydrants",
  eAndM: "Electrical & Mechanical (E & M)",
  hvac: "HVAC & Thermal Comfort",
  safetyAndCompliance: "BIS Safety & Compliance Center",
  utilities: "Utilities & Water Storage",
};

export function ModuleSettingsPage() {
  const { settings, setSettings } = useModuleSettings();
  const { currentRole, setRole } = useRole();
  const [activeTab, setActiveTab] = useState<string>("roles");

  const handleToggle = (module: keyof ModuleSettings) => {
    setSettings((prevSettings) => ({
      ...prevSettings,
      [module]: !prevSettings[module],
    }));
  };

  const rolesList = Object.keys(USER_ROLES) as UserRole[];

  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-border/60">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-extrabold font-headline tracking-tight text-white flex items-center gap-3">
            <div className="icon-tile-blue h-10 w-10">
              <Settings className="h-5 w-5" />
            </div>
            Enterprise Administration & Access Control
          </h1>
          <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
            Manage system role permissions, facility module activations, and operational access levels.
          </p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-5">
        <TabsList className="grid grid-cols-2 w-full sm:w-[420px] h-10 p-1 bg-slate-900/80 border border-border/80 rounded-xl">
          <TabsTrigger value="roles" className="text-xs sm:text-sm font-semibold gap-2 py-1.5">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <span>Role Permissions & Access</span>
          </TabsTrigger>
          <TabsTrigger value="modules" className="text-xs sm:text-sm font-semibold gap-2 py-1.5">
            <Layers className="h-4 w-4 text-emerald-400" />
            <span>Facility Modules</span>
          </TabsTrigger>
        </TabsList>

        {/* TAB 1: ROLE PERMISSIONS & ACCESS MATRIX */}
        <TabsContent value="roles" className="space-y-6">
          {/* Role Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {rolesList.map((r) => {
              const config = USER_ROLES[r];
              const isCurrent = currentRole === r;
              return (
                <Card 
                  key={r} 
                  className={`transition-all border rounded-2xl shadow-md stat-card-glow ${
                    isCurrent 
                      ? "ring-2 ring-primary border-primary/80 bg-slate-900/90" 
                      : "bg-card/90 border-border/80 hover:border-primary/40"
                  }`}
                >
                  <CardHeader className="p-5 pb-3 space-y-3">
                    <div className="flex items-center justify-between">
                      <Avatar className="h-12 w-12 border-2 border-border/80 shadow-xs">
                        <AvatarImage src={config.avatar} />
                        <AvatarFallback className="font-bold text-sm bg-primary/20 text-primary">{config.fallback}</AvatarFallback>
                      </Avatar>
                      <Badge 
                        variant={isCurrent ? "default" : "outline"} 
                        className={`text-xs uppercase font-mono px-2.5 py-0.5 ${isCurrent ? "bg-primary text-white font-bold" : "border-slate-700 text-slate-300"}`}
                      >
                        {config.accessLevel}
                      </Badge>
                    </div>

                    <div>
                      <CardTitle className="text-base font-bold text-white font-headline">
                        {config.name}
                      </CardTitle>
                      <CardDescription className="text-xs sm:text-sm text-primary font-semibold mt-0.5">
                        {config.badge} • {config.department}
                      </CardDescription>
                    </div>
                  </CardHeader>

                  <CardContent className="p-5 pt-1 space-y-4 text-xs sm:text-sm">
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      {config.description}
                    </p>

                    <div className="pt-3 border-t border-border/60 space-y-2">
                      <span className="font-bold text-white text-xs uppercase tracking-wider block">
                        Core Responsibilities:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {r === "admin" && (
                          <>
                            <Badge variant="secondary" className="text-xs bg-slate-800 text-slate-200 border-slate-700">User & Site Governance</Badge>
                            <Badge variant="secondary" className="text-xs bg-slate-800 text-slate-200 border-slate-700">Review All Submissions</Badge>
                            <Badge variant="secondary" className="text-xs bg-slate-800 text-slate-200 border-slate-700">System Override</Badge>
                          </>
                        )}
                        {r === "fire-safety-manager" && (
                          <>
                            <Badge variant="secondary" className="text-xs bg-slate-800 text-slate-200 border-slate-700">Fire Protection Sign-off</Badge>
                            <Badge variant="secondary" className="text-xs bg-slate-800 text-slate-200 border-slate-700">Approve Inspections</Badge>
                            <Badge variant="secondary" className="text-xs bg-slate-800 text-slate-200 border-slate-700">Issue BIS Certificates</Badge>
                          </>
                        )}
                        {r === "ehs-manager" && (
                          <>
                            <Badge variant="secondary" className="text-xs bg-slate-800 text-slate-200 border-slate-700">EHS Risk Scoring</Badge>
                            <Badge variant="secondary" className="text-xs bg-slate-800 text-slate-200 border-slate-700">Review E&M / HVAC / HK</Badge>
                            <Badge variant="secondary" className="text-xs bg-slate-800 text-slate-200 border-slate-700">Audit Compliance</Badge>
                          </>
                        )}
                        {r === "technician" && (
                          <>
                            <Badge variant="secondary" className="text-xs bg-slate-800 text-slate-200 border-slate-700">Execute 11-Pt Checks</Badge>
                            <Badge variant="secondary" className="text-xs bg-slate-800 text-slate-200 border-slate-700">Submit Facility Checklists</Badge>
                            <Badge variant="secondary" className="text-xs bg-slate-800 text-slate-200 border-slate-700">Photo & Voice Evidence</Badge>
                          </>
                        )}
                        {r === "auditor" && (
                          <>
                            <Badge variant="secondary" className="text-xs bg-slate-800 text-slate-200 border-slate-700">Read-Only Verification</Badge>
                            <Badge variant="secondary" className="text-xs bg-slate-800 text-slate-200 border-slate-700">Tamper-Proof Audit Logs</Badge>
                            <Badge variant="secondary" className="text-xs bg-slate-800 text-slate-200 border-slate-700">BIS IS 2190 Reports</Badge>
                          </>
                        )}
                        {r === "executive" && (
                          <>
                            <Badge variant="secondary" className="text-xs bg-slate-800 text-slate-200 border-slate-700">Multi-Site Executive KPI</Badge>
                            <Badge variant="secondary" className="text-xs bg-slate-800 text-slate-200 border-slate-700">Compliance Heatmap</Badge>
                            <Badge variant="secondary" className="text-xs bg-slate-800 text-slate-200 border-slate-700">Risk Analytics</Badge>
                          </>
                        )}
                      </div>
                    </div>

                    <Button
                      variant={isCurrent ? "default" : "outline"}
                      size="sm"
                      className={`w-full text-xs sm:text-sm font-bold h-9 mt-3 rounded-xl ${
                        isCurrent 
                          ? "bg-primary text-white shadow-sm" 
                          : "border-border/80 hover:border-primary/50 text-slate-200"
                      }`}
                      onClick={() => setRole(r)}
                    >
                      {isCurrent ? "Currently Active Persona" : "Switch to this Persona"}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Granular Permission Matrix Table */}
          <Card className="border border-border/80 bg-card/90 rounded-2xl shadow-md overflow-hidden">
            <CardHeader className="p-5 sm:p-6 pb-4 border-b border-border/60">
              <CardTitle className="text-base font-bold text-white flex items-center gap-2.5 font-headline">
                <FileCheck2 className="h-5 w-5 text-primary" />
                Granular Role-Based Access Control (RBAC) Matrix
              </CardTitle>
              <CardDescription className="text-xs sm:text-sm text-slate-400 mt-0.5">
                Detailed action capabilities per user role across all operational modules.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0 overflow-x-auto">
              <Table className="text-xs sm:text-sm">
                <TableHeader className="bg-slate-900/80">
                  <TableRow className="border-border/60">
                    <TableHead className="font-bold text-white py-3.5 pl-6">Capability / Feature</TableHead>
                    <TableHead className="font-bold text-center text-slate-300">Admin</TableHead>
                    <TableHead className="font-bold text-center text-slate-300">Fire Safety Mgr</TableHead>
                    <TableHead className="font-bold text-center text-slate-300">EHS Mgr</TableHead>
                    <TableHead className="font-bold text-center text-slate-300">Technician</TableHead>
                    <TableHead className="font-bold text-center text-slate-300">Auditor</TableHead>
                    <TableHead className="font-bold text-center text-slate-300 pr-6">Executive</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow className="border-border/60 hover:bg-slate-800/40">
                    <TableCell className="font-semibold text-white pl-6 py-4">Primary Facility View</TableCell>
                    <TableCell className="text-center font-semibold text-primary">Review & Approvals</TableCell>
                    <TableCell className="text-center font-semibold text-primary">Review & Approvals</TableCell>
                    <TableCell className="text-center font-semibold text-primary">Review & Approvals</TableCell>
                    <TableCell className="text-center font-semibold text-emerald-400">Checklist Form</TableCell>
                    <TableCell className="text-center font-semibold text-slate-400">Audit Ledger</TableCell>
                    <TableCell className="text-center font-semibold text-slate-400 pr-6">Executive BI</TableCell>
                  </TableRow>

                  <TableRow className="border-border/60 hover:bg-slate-800/40">
                    <TableCell className="font-semibold text-white pl-6 py-4">Submit Checklists (Field Execution)</TableCell>
                    <TableCell className="text-center"><Badge variant="outline" className="text-xs font-mono border-slate-700 bg-slate-800/60 text-slate-300">Override</Badge></TableCell>
                    <TableCell className="text-center"><Badge variant="outline" className="text-xs font-mono border-slate-700 bg-slate-800/60 text-slate-300">Override</Badge></TableCell>
                    <TableCell className="text-center"><Badge variant="outline" className="text-xs font-mono border-slate-700 bg-slate-800/60 text-slate-300">Override</Badge></TableCell>
                    <TableCell className="text-center"><CheckCircle2 className="h-5 w-5 text-emerald-400 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-5 w-5 text-slate-600 mx-auto" /></TableCell>
                    <TableCell className="text-center pr-6"><XCircle className="h-5 w-5 text-slate-600 mx-auto" /></TableCell>
                  </TableRow>

                  <TableRow className="border-border/60 hover:bg-slate-800/40">
                    <TableCell className="font-semibold text-white pl-6 py-4">Review & Sign Off Facility Submissions</TableCell>
                    <TableCell className="text-center"><CheckCircle2 className="h-5 w-5 text-emerald-400 mx-auto" /></TableCell>
                    <TableCell className="text-center"><CheckCircle2 className="h-5 w-5 text-emerald-400 mx-auto" /></TableCell>
                    <TableCell className="text-center"><CheckCircle2 className="h-5 w-5 text-emerald-400 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-5 w-5 text-slate-600 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-5 w-5 text-slate-600 mx-auto" /></TableCell>
                    <TableCell className="text-center pr-6"><XCircle className="h-5 w-5 text-slate-600 mx-auto" /></TableCell>
                  </TableRow>

                  <TableRow className="border-border/60 hover:bg-slate-800/40">
                    <TableCell className="font-semibold text-white pl-6 py-4">Approve Monthly Extinguisher Inspections</TableCell>
                    <TableCell className="text-center"><CheckCircle2 className="h-5 w-5 text-emerald-400 mx-auto" /></TableCell>
                    <TableCell className="text-center"><CheckCircle2 className="h-5 w-5 text-emerald-400 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-5 w-5 text-slate-600 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-5 w-5 text-slate-600 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-5 w-5 text-slate-600 mx-auto" /></TableCell>
                    <TableCell className="text-center pr-6"><XCircle className="h-5 w-5 text-slate-600 mx-auto" /></TableCell>
                  </TableRow>

                  <TableRow className="border-border/60 hover:bg-slate-800/40">
                    <TableCell className="font-semibold text-white pl-6 py-4">Generate BIS Compliance Certificates (PDF)</TableCell>
                    <TableCell className="text-center"><CheckCircle2 className="h-5 w-5 text-emerald-400 mx-auto" /></TableCell>
                    <TableCell className="text-center"><CheckCircle2 className="h-5 w-5 text-emerald-400 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-5 w-5 text-slate-600 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-5 w-5 text-slate-600 mx-auto" /></TableCell>
                    <TableCell className="text-center"><Badge variant="outline" className="text-xs font-mono border-slate-700 bg-slate-800/60 text-slate-300">Read-only</Badge></TableCell>
                    <TableCell className="text-center pr-6"><XCircle className="h-5 w-5 text-slate-600 mx-auto" /></TableCell>
                  </TableRow>

                  <TableRow className="border-border/60 hover:bg-slate-800/40">
                    <TableCell className="font-semibold text-white pl-6 py-4">Manage Users, Sites & Configurations</TableCell>
                    <TableCell className="text-center"><CheckCircle2 className="h-5 w-5 text-emerald-400 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-5 w-5 text-slate-600 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-5 w-5 text-slate-600 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-5 w-5 text-slate-600 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-5 w-5 text-slate-600 mx-auto" /></TableCell>
                    <TableCell className="text-center pr-6"><XCircle className="h-5 w-5 text-slate-600 mx-auto" /></TableCell>
                  </TableRow>

                  <TableRow className="border-border/60 hover:bg-slate-800/40">
                    <TableCell className="font-semibold text-white pl-6 py-4">Tamper-Evident Audit Trail Access</TableCell>
                    <TableCell className="text-center"><CheckCircle2 className="h-5 w-5 text-emerald-400 mx-auto" /></TableCell>
                    <TableCell className="text-center"><CheckCircle2 className="h-5 w-5 text-emerald-400 mx-auto" /></TableCell>
                    <TableCell className="text-center"><CheckCircle2 className="h-5 w-5 text-emerald-400 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-5 w-5 text-slate-600 mx-auto" /></TableCell>
                    <TableCell className="text-center"><CheckCircle2 className="h-5 w-5 text-emerald-400 mx-auto" /></TableCell>
                    <TableCell className="text-center pr-6"><XCircle className="h-5 w-5 text-slate-600 mx-auto" /></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 2: FACILITY MODULE MANAGEMENT */}
        <TabsContent value="modules">
          <Card className="border border-border/80 bg-card/90 rounded-2xl shadow-md overflow-hidden">
            <CardHeader className="p-5 sm:p-6 pb-4 border-b border-border/60">
              <div className="flex items-center gap-3">
                <div className="icon-tile-blue h-9 w-9">
                  <Settings className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="text-base font-bold text-white font-headline">Active Operational Modules</CardTitle>
                  <CardDescription className="text-xs sm:text-sm text-slate-400 mt-0.5">
                    Enable or disable operational modules across your enterprise facilities.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-5 sm:p-6 grid gap-4 sm:grid-cols-2">
              {(Object.keys(settings) as Array<keyof ModuleSettings>).map((key) => (
                <div 
                  key={key} 
                  className="flex items-center justify-between space-x-3 rounded-2xl border border-border/80 p-4 sm:p-5 bg-slate-900/60 hover:bg-slate-800/60 hover:border-primary/40 transition-all shadow-xs"
                >
                  <Label htmlFor={key} className="flex flex-col space-y-1 cursor-pointer">
                    <span className="text-sm font-bold text-white font-headline">{moduleLabels[key]}</span>
                    <span className="text-xs text-slate-400">
                      {settings[key] ? "Active & receiving telemetry" : "Disabled"}
                    </span>
                  </Label>
                  <Switch
                    id={key}
                    checked={settings[key]}
                    onCheckedChange={() => handleToggle(key)}
                  />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
