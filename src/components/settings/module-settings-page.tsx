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
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-headline tracking-tight text-foreground flex items-center gap-2.5">
          <Settings className="h-6 w-6 text-primary" />
          Enterprise Administration & Access Control
        </h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Manage system role permissions, facility module activations, and operational access levels.
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid grid-cols-2 w-full sm:w-96 bg-card border">
          <TabsTrigger value="roles" className="text-xs py-2 gap-1.5 font-semibold">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <span>Role Permissions & Access</span>
          </TabsTrigger>
          <TabsTrigger value="modules" className="text-xs py-2 gap-1.5 font-semibold">
            <Layers className="h-4 w-4 text-emerald-500" />
            <span>Facility Modules</span>
          </TabsTrigger>
        </TabsList>

        {/* TAB 1: ROLE PERMISSIONS & ACCESS MATRIX */}
        <TabsContent value="roles" className="space-y-6">
          {/* Role Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {rolesList.map((r) => {
              const config = USER_ROLES[r];
              const isCurrent = currentRole === r;
              return (
                <Card 
                  key={r} 
                  className={`transition-all border ${
                    isCurrent ? "ring-2 ring-primary border-primary bg-primary/5" : "bg-card hover:border-primary/40"
                  }`}
                >
                  <CardHeader className="p-4 pb-2 space-y-2">
                    <div className="flex items-center justify-between">
                      <Avatar className="h-10 w-10 border">
                        <AvatarImage src={config.avatar} />
                        <AvatarFallback>{config.fallback}</AvatarFallback>
                      </Avatar>
                      <Badge 
                        variant={isCurrent ? "default" : "outline"} 
                        className="text-[10px] uppercase font-mono"
                      >
                        {config.accessLevel}
                      </Badge>
                    </div>

                    <div>
                      <CardTitle className="text-sm font-bold text-foreground">
                        {config.name}
                      </CardTitle>
                      <CardDescription className="text-xs text-primary font-medium">
                        {config.badge} • {config.department}
                      </CardDescription>
                    </div>
                  </CardHeader>

                  <CardContent className="p-4 pt-1 space-y-3 text-xs">
                    <p className="text-muted-foreground text-[11px] leading-relaxed">
                      {config.description}
                    </p>

                    <div className="pt-2 border-t space-y-1.5">
                      <span className="font-semibold text-foreground text-[11px] block">
                        Core Responsibilities:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {r === "admin" && (
                          <>
                            <Badge variant="secondary" className="text-[10px]">User & Site Governance</Badge>
                            <Badge variant="secondary" className="text-[10px]">Review All Submissions</Badge>
                            <Badge variant="secondary" className="text-[10px]">System Override</Badge>
                          </>
                        )}
                        {r === "fire-safety-manager" && (
                          <>
                            <Badge variant="secondary" className="text-[10px]">Fire Protection Sign-off</Badge>
                            <Badge variant="secondary" className="text-[10px]">Approve Inspections</Badge>
                            <Badge variant="secondary" className="text-[10px]">Issue BIS Certificates</Badge>
                          </>
                        )}
                        {r === "ehs-manager" && (
                          <>
                            <Badge variant="secondary" className="text-[10px]">EHS Risk Scoring</Badge>
                            <Badge variant="secondary" className="text-[10px]">Review E&M / HVAC / HK</Badge>
                            <Badge variant="secondary" className="text-[10px]">Audit Compliance</Badge>
                          </>
                        )}
                        {r === "technician" && (
                          <>
                            <Badge variant="secondary" className="text-[10px]">Execute 11-Pt Checks</Badge>
                            <Badge variant="secondary" className="text-[10px]">Submit Facility Checklists</Badge>
                            <Badge variant="secondary" className="text-[10px]">Photo & Voice Evidence</Badge>
                          </>
                        )}
                        {r === "auditor" && (
                          <>
                            <Badge variant="secondary" className="text-[10px]">Read-Only Verification</Badge>
                            <Badge variant="secondary" className="text-[10px]">Tamper-Proof Audit Logs</Badge>
                            <Badge variant="secondary" className="text-[10px]">BIS IS 2190 Reports</Badge>
                          </>
                        )}
                        {r === "executive" && (
                          <>
                            <Badge variant="secondary" className="text-[10px]">Multi-Site Executive KPI</Badge>
                            <Badge variant="secondary" className="text-[10px]">Compliance Heatmap</Badge>
                            <Badge variant="secondary" className="text-[10px]">Risk Analytics</Badge>
                          </>
                        )}
                      </div>
                    </div>

                    <Button
                      variant={isCurrent ? "default" : "outline"}
                      size="sm"
                      className="w-full text-xs h-7 mt-2"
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
          <Card>
            <CardHeader className="p-4 pb-3 border-b">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <FileCheck2 className="h-4 w-4 text-primary" />
                Granular Role-Based Access Control (RBAC) Matrix
              </CardTitle>
              <CardDescription className="text-xs">
                Detailed action capabilities per user role across all operational modules.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0 overflow-x-auto">
              <Table className="text-xs">
                <TableHeader className="bg-muted/40">
                  <TableRow>
                    <TableHead className="font-bold">Capability / Feature</TableHead>
                    <TableHead className="font-bold text-center">Admin</TableHead>
                    <TableHead className="font-bold text-center">Fire Safety Mgr</TableHead>
                    <TableHead className="font-bold text-center">EHS Mgr</TableHead>
                    <TableHead className="font-bold text-center">Technician</TableHead>
                    <TableHead className="font-bold text-center">Auditor</TableHead>
                    <TableHead className="font-bold text-center">Executive</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Primary Facility View</TableCell>
                    <TableCell className="text-center font-semibold text-primary">Review & Approvals</TableCell>
                    <TableCell className="text-center font-semibold text-primary">Review & Approvals</TableCell>
                    <TableCell className="text-center font-semibold text-primary">Review & Approvals</TableCell>
                    <TableCell className="text-center font-semibold text-emerald-500">Checklist Form</TableCell>
                    <TableCell className="text-center font-semibold text-muted-foreground">Audit Ledger</TableCell>
                    <TableCell className="text-center font-semibold text-muted-foreground">Executive BI</TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="font-medium">Submit Checklists (Field Execution)</TableCell>
                    <TableCell className="text-center"><Badge variant="outline" className="text-[10px]">Override</Badge></TableCell>
                    <TableCell className="text-center"><Badge variant="outline" className="text-[10px]">Override</Badge></TableCell>
                    <TableCell className="text-center"><Badge variant="outline" className="text-[10px]">Override</Badge></TableCell>
                    <TableCell className="text-center"><CheckCircle2 className="h-4 w-4 text-emerald-500 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-4 w-4 text-muted-foreground/40 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-4 w-4 text-muted-foreground/40 mx-auto" /></TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="font-medium">Review & Sign Off Facility Submissions</TableCell>
                    <TableCell className="text-center"><CheckCircle2 className="h-4 w-4 text-emerald-500 mx-auto" /></TableCell>
                    <TableCell className="text-center"><CheckCircle2 className="h-4 w-4 text-emerald-500 mx-auto" /></TableCell>
                    <TableCell className="text-center"><CheckCircle2 className="h-4 w-4 text-emerald-500 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-4 w-4 text-muted-foreground/40 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-4 w-4 text-muted-foreground/40 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-4 w-4 text-muted-foreground/40 mx-auto" /></TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="font-medium">Approve Monthly Extinguisher Inspections</TableCell>
                    <TableCell className="text-center"><CheckCircle2 className="h-4 w-4 text-emerald-500 mx-auto" /></TableCell>
                    <TableCell className="text-center"><CheckCircle2 className="h-4 w-4 text-emerald-500 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-4 w-4 text-muted-foreground/40 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-4 w-4 text-muted-foreground/40 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-4 w-4 text-muted-foreground/40 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-4 w-4 text-muted-foreground/40 mx-auto" /></TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="font-medium">Generate BIS Compliance Certificates (PDF)</TableCell>
                    <TableCell className="text-center"><CheckCircle2 className="h-4 w-4 text-emerald-500 mx-auto" /></TableCell>
                    <TableCell className="text-center"><CheckCircle2 className="h-4 w-4 text-emerald-500 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-4 w-4 text-muted-foreground/40 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-4 w-4 text-muted-foreground/40 mx-auto" /></TableCell>
                    <TableCell className="text-center"><Badge variant="outline" className="text-[10px]">Read-only</Badge></TableCell>
                    <TableCell className="text-center"><XCircle className="h-4 w-4 text-muted-foreground/40 mx-auto" /></TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="font-medium">Manage Users, Sites & Configurations</TableCell>
                    <TableCell className="text-center"><CheckCircle2 className="h-4 w-4 text-emerald-500 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-4 w-4 text-muted-foreground/40 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-4 w-4 text-muted-foreground/40 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-4 w-4 text-muted-foreground/40 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-4 w-4 text-muted-foreground/40 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-4 w-4 text-muted-foreground/40 mx-auto" /></TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="font-medium">Tamper-Evident Audit Trail Access</TableCell>
                    <TableCell className="text-center"><CheckCircle2 className="h-4 w-4 text-emerald-500 mx-auto" /></TableCell>
                    <TableCell className="text-center"><CheckCircle2 className="h-4 w-4 text-emerald-500 mx-auto" /></TableCell>
                    <TableCell className="text-center"><CheckCircle2 className="h-4 w-4 text-emerald-500 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-4 w-4 text-muted-foreground/40 mx-auto" /></TableCell>
                    <TableCell className="text-center"><CheckCircle2 className="h-4 w-4 text-emerald-500 mx-auto" /></TableCell>
                    <TableCell className="text-center"><XCircle className="h-4 w-4 text-muted-foreground/40 mx-auto" /></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 2: FACILITY MODULE MANAGEMENT */}
        <TabsContent value="modules">
          <Card>
            <CardHeader className="p-4 pb-3 border-b">
              <div className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-primary" />
                <CardTitle className="text-sm font-semibold">Active Operational Modules</CardTitle>
              </div>
              <CardDescription className="text-xs">
                Enable or disable operational modules across your enterprise facilities.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-4 grid gap-3 sm:grid-cols-2">
              {(Object.keys(settings) as Array<keyof ModuleSettings>).map((key) => (
                <div 
                  key={key} 
                  className="flex items-center justify-between space-x-2 rounded-lg border p-3 bg-card hover:bg-muted/20"
                >
                  <Label htmlFor={key} className="flex flex-col space-y-1 cursor-pointer">
                    <span className="text-xs font-semibold text-foreground">{moduleLabels[key]}</span>
                    <span className="text-[10px] text-muted-foreground">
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
