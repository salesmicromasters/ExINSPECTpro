"use client";

import { useState } from "react";
import { 
  Building2, 
  QrCode, 
  Wifi, 
  WifiOff, 
  UserCheck, 
  Globe, 
  ShieldCheck, 
  RotateCcw,
  Sparkles,
  ChevronDown
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useRole } from "@/context/role-context";
import { useLocalStore } from "@/lib/store";
import { USER_ROLES, UserRole } from "@/lib/roles";
import { NotificationCenter } from "@/components/notifications/notification-center";
import { QRScannerModal } from "@/components/qr/qr-scanner-modal";
import { useToast } from "@/hooks/use-toast";

export function AppHeader() {
  const { currentRole, setRole, roleConfig } = useRole();
  const { selectedSite, setSelectedSite, sites, isOffline, toggleOfflineMode, offlineQueueCount, resetToDemoDefaults } = useLocalStore();
  const [qrScannerOpen, setQrScannerOpen] = useState(false);
  const { toast } = useToast();

  const handleRoleChange = (newRole: UserRole) => {
    setRole(newRole);
    toast({
      title: `Switched Persona: ${USER_ROLES[newRole].badge}`,
      description: `Viewing application with ${USER_ROLES[newRole].description}`,
    });
  };

  const handleReset = () => {
    resetToDemoDefaults();
    toast({
      title: "Demo Data Reset",
      description: "Local database restored to fresh initial state with sample sites and extinguishers.",
    });
  };

  return (
    <>
      <header className="sticky top-0 z-20 flex h-14 sm:h-16 lg:h-18 items-center gap-1.5 sm:gap-3 border-b border-white/[0.08] bg-[#05070D]/85 px-2.5 sm:px-4 lg:px-7 backdrop-blur-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.5)] w-full max-w-full min-w-0">
        <div className="md:hidden shrink-0">
          <SidebarTrigger />
        </div>

        {/* Site Switcher */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
          <div className="h-8 w-8 rounded-xl bg-blue-500/10 border border-blue-500/20 hidden md:flex items-center justify-center text-blue-400 shrink-0">
            <Building2 className="h-4 w-4" />
          </div>
          <Select value={selectedSite} onValueChange={setSelectedSite}>
            <SelectTrigger className="h-8 sm:h-9 text-xs sm:text-sm font-medium w-[125px] xs:w-[150px] sm:w-[220px] md:w-[250px] bg-white/[0.04] border-white/[0.08] hover:border-white/20 hover:bg-white/[0.06] rounded-xl shadow-xs transition-all truncate">
              <SelectValue placeholder="Facility Site" />
            </SelectTrigger>
            <SelectContent className="text-xs sm:text-sm bg-[#0B0E17] border-white/[0.1] backdrop-blur-xl max-w-[95vw]">
              <SelectItem value="ALL">🌐 Multi-Site Global Overview</SelectItem>
              {sites.map(s => (
                <SelectItem key={s.id} value={s.id}>
                  🏢 {s.name} ({s.code})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Action Controls & Role Persona Switcher */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 ml-auto shrink-0">
          {/* Quick QR Scanner Button */}
          <Button 
            variant="outline" 
            size="sm" 
            className="h-8 sm:h-9 px-2 sm:px-3 gap-1.5 text-xs sm:text-sm font-semibold bg-white/[0.03] hover:bg-blue-500/10 border-white/[0.08] hover:border-blue-500/30 text-slate-200 hover:text-blue-300 rounded-xl transition-all shadow-xs"
            onClick={() => setQrScannerOpen(true)}
            title="Scan QR Code"
          >
            <QrCode className="h-4 w-4 text-blue-400" />
            <span className="hidden sm:inline">Scan QR</span>
          </Button>

          {/* Offline Sync Simulator */}
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleOfflineMode}
            className={`h-8 gap-1.5 text-xs font-semibold px-2 sm:px-3 rounded-full border transition-all ${
              isOffline 
                ? "bg-amber-500/15 border-amber-500/40 text-amber-300 animate-pulse" 
                : "bg-emerald-500/10 border-emerald-500/25 text-emerald-300 hover:bg-emerald-500/15"
            }`}
            title="Toggle Offline Inspection Mode"
          >
            {isOffline ? (
              <>
                <WifiOff className="h-3.5 w-3.5 text-amber-400" />
                <span className="hidden md:inline font-mono text-[11px]">
                  Offline ({offlineQueueCount})
                </span>
              </>
            ) : (
              <>
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="hidden md:inline text-[11px] font-medium">Sync</span>
              </>
            )}
          </Button>

          {/* Live Notification Center Popover */}
          <NotificationCenter />

          {/* Reset Demo Data */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 sm:h-9 w-8 sm:w-9 text-slate-400 hover:text-slate-100 hover:bg-white/[0.05] hidden sm:flex rounded-xl"
            onClick={handleReset}
            title="Reset to Demo State"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>

          {/* Role Persona Switcher Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 sm:h-9 lg:h-10 gap-1.5 sm:gap-2.5 px-1.5 sm:pl-1.5 sm:pr-3.5 rounded-full border-white/[0.08] bg-white/[0.04] hover:bg-white/[0.08] hover:border-white/20 shadow-xs transition-all">
                <Avatar className="h-6 w-6 sm:h-7 sm:h-7 ring-1 ring-white/20">
                  <AvatarImage src={roleConfig.avatar} />
                  <AvatarFallback className="font-bold text-xs bg-primary/20 text-primary">{roleConfig.fallback}</AvatarFallback>
                </Avatar>
                <div className="hidden sm:flex flex-col items-start text-left">
                  <span className="text-xs sm:text-sm font-semibold leading-tight truncate max-w-[90px] md:max-w-[130px] text-slate-200">
                    {roleConfig.badge}
                  </span>
                </div>
                <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[290px] sm:w-84 p-2.5 bg-[#0B0E17]/95 border-white/[0.1] backdrop-blur-2xl shadow-2xl rounded-2xl max-w-[95vw]">
              <DropdownMenuLabel className="font-semibold text-sm flex items-center justify-between">
                <span className="text-white font-headline">Active Persona</span>
                <Badge variant="outline" className="text-xs bg-primary/10 text-primary border-primary/30 font-mono px-2 py-0.5">
                  {roleConfig.badge}
                </Badge>
              </DropdownMenuLabel>
              <p className="px-2 text-xs text-slate-400 pb-2 leading-normal">{roleConfig.name}</p>
              <DropdownMenuSeparator className="bg-white/[0.08]" />

              <DropdownMenuLabel className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-1">
                Switch Role (Demo):
              </DropdownMenuLabel>
              <DropdownMenuRadioGroup value={currentRole} onValueChange={(val) => handleRoleChange(val as UserRole)}>
                {(Object.keys(USER_ROLES) as UserRole[]).map((r) => {
                  const rc = USER_ROLES[r];
                  return (
                    <DropdownMenuRadioItem key={r} value={r} className="cursor-pointer py-2 items-start gap-2.5 rounded-xl hover:bg-white/[0.06] transition-colors">
                      <Avatar className="h-7 w-7 mt-0.5 border border-white/[0.1] shrink-0">
                        <AvatarImage src={rc.avatar} />
                        <AvatarFallback>{rc.fallback}</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col min-w-0">
                        <span className="text-xs font-bold text-white truncate">{rc.name}</span>
                        <span className="text-[11px] text-primary font-medium">{rc.badge} • {rc.department}</span>
                        <span className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">{rc.description}</span>
                      </div>
                    </DropdownMenuRadioItem>
                  );
                })}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* QR Scanner Global Modal */}
      <QRScannerModal open={qrScannerOpen} onOpenChange={setQrScannerOpen} />
    </>
  );
}
