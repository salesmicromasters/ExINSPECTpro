"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Flame,
  LayoutDashboard,
  Settings,
  Shield,
  FileText,
  Building2,
  Wrench,
  BadgeCheck,
  ClipboardList,
  Layers,
  ChevronDown,
  MapPin,
  Building,
  Landmark,
  Layers2,
  HardDrive,
  Monitor,
  User,
  LayoutGrid,
  QrCode,
  CheckCircle2,
  Activity,
  History,
  Award,
  Radio,
  BarChart3,
  Zap,
  Car,
  Home,
  Thermometer
} from "lucide-react";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useRole } from "@/context/role-context";

export function AppSidebar() {
  const [onboardOpen, setOnboardOpen] = useState(false);
  const pathname = usePathname();
  const { currentRole, roleConfig } = useRole();

  const isTechnician = currentRole === "technician";
  const isAuditor = currentRole === "auditor";
  const isExecutive = currentRole === "executive";

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-red-500 to-orange-600 shadow-md">
            <Flame className="text-white size-5" />
          </div>
          <div>
            <h1 className="text-base font-headline font-bold text-foreground leading-none">
              Ex-INSPECT <span className="text-primary text-xs font-mono font-normal">PRO</span>
            </h1>
            <p className="text-[10px] text-muted-foreground font-sans">Fire Extinguisher Safety Hub</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {/* Core Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel>Operations & Control</SidebarGroupLabel>
          <SidebarMenu>
            {/* Dashboard */}
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname === "/"}>
                <Link href="/">
                  <BarChart3 className="text-primary" />
                  <span>Dashboards</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            {/* Asset Management */}
            {!isExecutive && (
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname.startsWith("/assets")}>
                  <Link href="/assets">
                    <Building2 className="text-orange-400" />
                    <span>Extinguisher Register</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}

            {/* QR Management */}
            {!isExecutive && (
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname.startsWith("/qr")}>
                  <Link href="/qr">
                    <QrCode className="text-blue-400" />
                    <span>QR Code Hub</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}

            {/* Monthly Inspections */}
            {!isExecutive && (
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname.startsWith("/inspections")}>
                  <Link href="/inspections">
                    <CheckCircle2 className="text-emerald-400" />
                    <span>Monthly Inspections</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}

            {/* Maintenance Management */}
            {!isExecutive && !isAuditor && (
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname.startsWith("/maintenance")}>
                  <Link href="/maintenance">
                    <Wrench className="text-amber-400" />
                    <span>Maintenance & AMC</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}

            {/* Hydrostatic Testing */}
            {!isExecutive && !isAuditor && (
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname.startsWith("/hydro-test")}>
                  <Link href="/hydro-test">
                    <Activity className="text-cyan-400" />
                    <span>Hydrostatic Testing</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}

            {/* PDF Certificate Management */}
            {!isExecutive && (
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname.startsWith("/certificates")}>
                  <Link href="/certificates">
                    <Award className="text-yellow-400" />
                    <span>Certificates (BIS / PDF)</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}
          </SidebarMenu>
        </SidebarGroup>

        {/* Facility & Operational Modules */}
        <SidebarGroup>
          <SidebarGroupLabel>Facility Modules</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <Link href="/?tab=eandm">
                  <Zap className="text-amber-400" />
                  <span>E & M (Electrical & Mech)</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <Link href="/?tab=utilities">
                  <Car className="text-blue-400" />
                  <span>Utilities & Parking</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <Link href="/?tab=hvac">
                  <Thermometer className="text-cyan-400" />
                  <span>HVAC Systems</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <Link href="/?tab=security">
                  <Shield className="text-purple-400" />
                  <span>Security & Surveillance</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <Link href="/?tab=housekeeping">
                  <Home className="text-emerald-400" />
                  <span>Housekeeping</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <Link href="/?tab=admin">
                  <ClipboardList className="text-orange-400" />
                  <span>General Administration</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <Link href="/?tab=fire">
                  <Flame className="text-red-500" />
                  <span>Fire Protection Systems</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        {/* Compliance & Audit */}
        <SidebarGroup>
          <SidebarGroupLabel>Governance & Standards</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname.startsWith("/compliance")}>
                <Link href="/compliance">
                  <BadgeCheck className="text-green-500" />
                  <span>BIS Compliance Center</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname.startsWith("/audit")}>
                <Link href="/audit">
                  <History className="text-purple-400" />
                  <span>Audit Trail & Traceability</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        {/* Multi-Site Onboarding (Admin / Managers) */}
        {!isTechnician && !isAuditor && !isExecutive && (
          <SidebarGroup>
            <SidebarGroupLabel>Multi-Site Hierarchy</SidebarGroupLabel>
            <SidebarMenu>
              <Collapsible open={onboardOpen} onOpenChange={setOnboardOpen}>
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                      <Layers />
                      <span>Facility Onboarding</span>
                      <ChevronDown className={cn("ml-auto size-4 transition-transform", onboardOpen && "rotate-180")} />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                </SidebarMenuItem>
                <CollapsibleContent>
                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton asChild>
                        <Link href="/onboard/country"><Landmark />Country</Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton asChild>
                        <Link href="/onboard/city"><MapPin />City</Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton asChild>
                        <Link href="/onboard/facility"><Building />Facility Site</Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton asChild>
                        <Link href="/onboard/building"><Building2 />Building</Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton asChild>
                        <Link href="/onboard/floor"><Layers2 />Floor</Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton asChild>
                        <Link href="/onboard/room"><LayoutGrid />Room / Zone</Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton asChild>
                        <Link href="/onboard/user"><User />User & Roles</Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                </CollapsibleContent>
              </Collapsible>
            </SidebarMenu>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter className="p-3">
        <div className="rounded-lg bg-card/60 border p-2.5 space-y-1.5 mb-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Role Persona</span>
            <Badge variant="outline" className="text-[9px] font-mono px-1 py-0 bg-primary/10 text-primary">
              {roleConfig.badge}
            </Badge>
          </div>
          <p className="text-[11px] font-semibold text-foreground truncate">{roleConfig.name.split(" (")[0]}</p>
        </div>

        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname.startsWith("/settings")}>
              <Link href="/settings">
                <Settings className="h-4 w-4" />
                <span>System Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
