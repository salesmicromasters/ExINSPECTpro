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
  Thermometer,
  ShieldAlert,
  Sparkles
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
  useSidebar,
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
  const { setOpenMobile, isMobile } = useSidebar();

  const handleNavClick = () => {
    if (isMobile) {
      setOpenMobile(false);
    }
  };

  const isTechnician = currentRole === "technician";
  const isAuditor = currentRole === "auditor";
  const isExecutive = currentRole === "executive";

  return (
    <Sidebar className="border-r border-white/[0.06] bg-[#05070D]/90 backdrop-blur-2xl">
      <SidebarHeader className="p-4 lg:p-5 pb-3 border-b border-white/[0.06]">
        <Link href="/" className="flex items-center gap-3.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-red-600 via-orange-500 to-amber-400 shadow-md shadow-orange-500/20 ring-1 ring-white/25 transition-transform group-hover:scale-105">
            <Flame className="text-white h-5 w-5 stroke-[2.5]" />
          </div>
          <div className="space-y-0.5">
            <h1 className="text-base font-headline font-extrabold tracking-tight text-white flex items-center gap-1.5">
              Ex-INSPECT <span className="bg-blue-500/15 text-blue-400 border border-blue-500/30 text-[9px] px-1.5 py-0.5 rounded-full font-mono font-bold tracking-wider">PRO</span>
            </h1>
            <p className="text-[11px] text-slate-400 font-medium tracking-wide">Enterprise Fire Safety & Compliance</p>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-3 py-4 space-y-5">
        {/* Core Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-1.5">
            Operations & Control
          </SidebarGroupLabel>
          <SidebarMenu className="space-y-1">
            {/* Dashboard */}
            <SidebarMenuItem>
              <SidebarMenuButton 
                asChild 
                isActive={pathname === "/"} 
                className="h-10 px-3 rounded-xl text-sm font-semibold transition-all hover:bg-white/[0.04] data-[active=true]:bg-blue-500/[0.12] data-[active=true]:text-blue-400 data-[active=true]:border data-[active=true]:border-blue-500/30 data-[active=true]:shadow-xs"
              >
                <Link href="/" onClick={handleNavClick} className="flex items-center gap-3">
                  <div className="h-7 w-7 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                    <BarChart3 className="h-4 w-4" />
                  </div>
                  <span>Safety Dashboards</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            {/* Asset Management */}
            {!isExecutive && (
              <SidebarMenuItem>
                <SidebarMenuButton 
                  asChild 
                  isActive={pathname.startsWith("/assets")}
                  className="h-10 px-3 rounded-xl text-sm font-semibold transition-all hover:bg-white/[0.04] data-[active=true]:bg-orange-500/[0.12] data-[active=true]:text-orange-400 data-[active=true]:border data-[active=true]:border-orange-500/30 data-[active=true]:shadow-xs"
                >
                  <Link href="/assets" onClick={handleNavClick} className="flex items-center gap-3">
                    <div className="h-7 w-7 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-400">
                      <Building2 className="h-4 w-4" />
                    </div>
                    <span>Extinguisher Register</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}

            {/* QR Management */}
            {!isExecutive && (
              <SidebarMenuItem>
                <SidebarMenuButton 
                  asChild 
                  isActive={pathname.startsWith("/qr")}
                  className="h-10 px-3 rounded-xl text-sm font-semibold transition-all hover:bg-white/[0.04] data-[active=true]:bg-cyan-500/[0.12] data-[active=true]:text-cyan-400 data-[active=true]:border data-[active=true]:border-cyan-500/30 data-[active=true]:shadow-xs"
                >
                  <Link href="/qr" onClick={handleNavClick} className="flex items-center gap-3">
                    <div className="h-7 w-7 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                      <QrCode className="h-4 w-4" />
                    </div>
                    <span>QR Code Hub</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}

            {/* Monthly Inspections */}
            {!isExecutive && (
              <SidebarMenuItem>
                <SidebarMenuButton 
                  asChild 
                  isActive={pathname.startsWith("/inspections")}
                  className="h-10 px-3 rounded-xl text-sm font-semibold transition-all hover:bg-white/[0.04] data-[active=true]:bg-emerald-500/[0.12] data-[active=true]:text-emerald-400 data-[active=true]:border data-[active=true]:border-emerald-500/30 data-[active=true]:shadow-xs"
                >
                  <Link href="/inspections" onClick={handleNavClick} className="flex items-center gap-3">
                    <div className="h-7 w-7 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" />
                    </div>
                    <span>Monthly Inspections</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}

            {/* Maintenance Management */}
            {!isExecutive && !isAuditor && (
              <SidebarMenuItem>
                <SidebarMenuButton 
                  asChild 
                  isActive={pathname.startsWith("/maintenance")}
                  className="h-10 px-3 rounded-xl text-sm font-semibold transition-all hover:bg-white/[0.04] data-[active=true]:bg-amber-500/[0.12] data-[active=true]:text-amber-400 data-[active=true]:border data-[active=true]:border-amber-500/30 data-[active=true]:shadow-xs"
                >
                  <Link href="/maintenance" onClick={handleNavClick} className="flex items-center gap-3">
                    <div className="h-7 w-7 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400">
                      <Wrench className="h-4 w-4" />
                    </div>
                    <span>Maintenance & AMC</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}

            {/* Hydrostatic Testing */}
            {!isExecutive && !isAuditor && (
              <SidebarMenuItem>
                <SidebarMenuButton 
                  asChild 
                  isActive={pathname.startsWith("/hydro-test")}
                  className="h-10 px-3 rounded-xl text-sm font-semibold transition-all hover:bg-white/[0.04] data-[active=true]:bg-sky-500/[0.12] data-[active=true]:text-sky-400 data-[active=true]:border data-[active=true]:border-sky-500/30 data-[active=true]:shadow-xs"
                >
                  <Link href="/hydro-test" onClick={handleNavClick} className="flex items-center gap-3">
                    <div className="h-7 w-7 rounded-lg bg-sky-500/10 flex items-center justify-center text-sky-400">
                      <Activity className="h-4 w-4" />
                    </div>
                    <span>Hydrostatic Testing</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}

            {/* PDF Certificate Management */}
            {!isExecutive && (
              <SidebarMenuItem>
                <SidebarMenuButton 
                  asChild 
                  isActive={pathname.startsWith("/certificates")}
                  className="h-10 px-3 rounded-xl text-sm font-semibold transition-all hover:bg-white/[0.04] data-[active=true]:bg-yellow-500/[0.12] data-[active=true]:text-yellow-400 data-[active=true]:border data-[active=true]:border-yellow-500/30 data-[active=true]:shadow-xs"
                >
                  <Link href="/certificates" onClick={handleNavClick} className="flex items-center gap-3">
                    <div className="h-7 w-7 rounded-lg bg-yellow-500/10 flex items-center justify-center text-yellow-400">
                      <Award className="h-4 w-4" />
                    </div>
                    <span>Certificates (BIS / PDF)</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}
          </SidebarMenu>
        </SidebarGroup>

        {/* Facility & Operational Modules */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-1.5">
            Facility Modules
          </SidebarGroupLabel>
          <SidebarMenu className="space-y-1">
            <SidebarMenuItem>
              <SidebarMenuButton asChild className="h-9 px-3 rounded-xl text-sm font-medium hover:bg-white/[0.04]">
                <Link href="/?tab=eandm" onClick={handleNavClick} className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-md bg-amber-500/10 flex items-center justify-center text-amber-400">
                    <Zap className="h-3.5 w-3.5" />
                  </div>
                  <span>E & M (Electrical & Mech)</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild className="h-9 px-3 rounded-xl text-sm font-medium hover:bg-white/[0.04]">
                <Link href="/?tab=utilities" onClick={handleNavClick} className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-md bg-blue-500/10 flex items-center justify-center text-blue-400">
                    <Car className="h-3.5 w-3.5" />
                  </div>
                  <span>Utilities & Parking</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild className="h-9 px-3 rounded-xl text-sm font-medium hover:bg-white/[0.04]">
                <Link href="/?tab=hvac" onClick={handleNavClick} className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-md bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                    <Thermometer className="h-3.5 w-3.5" />
                  </div>
                  <span>HVAC Systems</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild className="h-9 px-3 rounded-xl text-sm font-medium hover:bg-white/[0.04]">
                <Link href="/?tab=security" onClick={handleNavClick} className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-md bg-purple-500/10 flex items-center justify-center text-purple-400">
                    <Shield className="h-3.5 w-3.5" />
                  </div>
                  <span>Security & Surveillance</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild className="h-9 px-3 rounded-xl text-sm font-medium hover:bg-white/[0.04]">
                <Link href="/?tab=housekeeping" onClick={handleNavClick} className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-md bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                    <Home className="h-3.5 w-3.5" />
                  </div>
                  <span>Housekeeping</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild className="h-9 px-3 rounded-xl text-sm font-medium hover:bg-white/[0.04]">
                <Link href="/?tab=admin" onClick={handleNavClick} className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-md bg-orange-500/10 flex items-center justify-center text-orange-400">
                    <ClipboardList className="h-3.5 w-3.5" />
                  </div>
                  <span>General Administration</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild className="h-9 px-3 rounded-xl text-sm font-medium hover:bg-white/[0.04]">
                <Link href="/?tab=fire" onClick={handleNavClick} className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-md bg-red-500/10 flex items-center justify-center text-red-400">
                    <Flame className="h-3.5 w-3.5" />
                  </div>
                  <span>Fire Protection Systems</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        {/* Compliance & Governance */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-1.5">
            Governance & Standards
          </SidebarGroupLabel>
          <SidebarMenu className="space-y-1">
            <SidebarMenuItem>
              <SidebarMenuButton 
                asChild 
                isActive={pathname.startsWith("/compliance")}
                className="h-10 px-3 rounded-xl text-sm font-semibold transition-all hover:bg-white/[0.04] data-[active=true]:bg-emerald-500/[0.12] data-[active=true]:text-emerald-400 data-[active=true]:border data-[active=true]:border-emerald-500/30 data-[active=true]:shadow-xs"
              >
                <Link href="/compliance" onClick={handleNavClick} className="flex items-center gap-3">
                  <div className="h-7 w-7 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                    <BadgeCheck className="h-4 w-4" />
                  </div>
                  <span>BIS Compliance Center</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton 
                asChild 
                isActive={pathname.startsWith("/audit")}
                className="h-10 px-3 rounded-xl text-sm font-semibold transition-all hover:bg-white/[0.04] data-[active=true]:bg-purple-500/[0.12] data-[active=true]:text-purple-400 data-[active=true]:border data-[active=true]:border-purple-500/30 data-[active=true]:shadow-xs"
              >
                <Link href="/audit" onClick={handleNavClick} className="flex items-center gap-3">
                  <div className="h-7 w-7 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400">
                    <History className="h-4 w-4" />
                  </div>
                  <span>Audit Trail & Logs</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        {/* Multi-Site Onboarding (Admin / Managers) */}
        {!isTechnician && !isAuditor && !isExecutive && (
          <SidebarGroup>
            <SidebarGroupLabel className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-1.5">
              Multi-Site Hierarchy
            </SidebarGroupLabel>
            <SidebarMenu>
              <Collapsible open={onboardOpen} onOpenChange={setOnboardOpen}>
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton className="h-10 px-3 rounded-xl text-sm font-semibold hover:bg-white/[0.04]">
                      <div className="h-7 w-7 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                        <Layers className="h-4 w-4" />
                      </div>
                      <span>Facility Onboarding</span>
                      <ChevronDown className={cn("ml-auto h-4 w-4 transition-transform", onboardOpen && "rotate-180")} />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                </SidebarMenuItem>
                <CollapsibleContent>
                  <SidebarMenuSub className="ml-5 pl-3 border-l border-white/[0.08] space-y-1 my-1">
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton asChild className="h-8 text-xs font-medium">
                        <Link href="/onboard/country" onClick={handleNavClick}><Landmark className="h-3.5 w-3.5 text-slate-400" />Country</Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton asChild className="h-8 text-xs font-medium">
                        <Link href="/onboard/city" onClick={handleNavClick}><MapPin className="h-3.5 w-3.5 text-slate-400" />City</Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton asChild className="h-8 text-xs font-medium">
                        <Link href="/onboard/facility" onClick={handleNavClick}><Building className="h-3.5 w-3.5 text-slate-400" />Facility Site</Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton asChild className="h-8 text-xs font-medium">
                        <Link href="/onboard/building" onClick={handleNavClick}><Building2 className="h-3.5 w-3.5 text-slate-400" />Building</Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton asChild className="h-8 text-xs font-medium">
                        <Link href="/onboard/floor" onClick={handleNavClick}><Layers2 className="h-3.5 w-3.5 text-slate-400" />Floor</Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton asChild className="h-8 text-xs font-medium">
                        <Link href="/onboard/room" onClick={handleNavClick}><LayoutGrid className="h-3.5 w-3.5 text-slate-400" />Room / Zone</Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton asChild className="h-8 text-xs font-medium">
                        <Link href="/onboard/user" onClick={handleNavClick}><User className="h-3.5 w-3.5 text-slate-400" />User & Roles</Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                </CollapsibleContent>
              </Collapsible>
            </SidebarMenu>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter className="p-3 border-t border-white/[0.06]">
        <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-3 space-y-2 mb-2 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase font-bold text-slate-400 tracking-wider">Active Persona</span>
            <Badge variant="outline" className="text-[10px] font-mono px-2 py-0.5 bg-blue-500/10 text-blue-400 border-blue-500/30">
              {roleConfig.badge}
            </Badge>
          </div>
          <p className="text-xs font-semibold text-slate-200 truncate">{roleConfig.name.split(" (")[0]}</p>
        </div>

        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname.startsWith("/settings")} className="h-10 px-3 rounded-xl text-sm font-semibold hover:bg-white/[0.04]">
              <Link href="/settings" onClick={handleNavClick} className="flex items-center gap-3">
                <div className="h-7 w-7 rounded-lg bg-white/[0.05] flex items-center justify-center text-slate-300">
                  <Settings className="h-4 w-4" />
                </div>
                <span>System Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

