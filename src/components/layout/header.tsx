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
  Sparkles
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
      <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-background/90 px-4 backdrop-blur-md lg:px-6">
        <div className="md:hidden">
          <SidebarTrigger />
        </div>

        {/* Site Switcher */}
        <div className="flex items-center gap-2">
          <Building2 className="h-4 w-4 text-muted-foreground hidden sm:inline" />
          <Select value={selectedSite} onValueChange={setSelectedSite}>
            <SelectTrigger className="h-8 text-xs w-[140px] sm:w-[210px] bg-muted/50 border-border">
              <SelectValue placeholder="Select Facility Site" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">🌐 All Multi-Sites (Global)</SelectItem>
              {sites.map(s => (
                <SelectItem key={s.id} value={s.id}>
                  🏢 {s.name} ({s.code})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Action Controls & Role Persona Switcher */}
        <div className="flex items-center gap-2 ml-auto">
          {/* Quick QR Scanner Button */}
          <Button 
            variant="outline" 
            size="sm" 
            className="h-8 gap-1 text-xs bg-primary/5 hover:bg-primary/10 border-primary/20 text-foreground"
            onClick={() => setQrScannerOpen(true)}
          >
            <QrCode className="h-3.5 w-3.5 text-primary" />
            <span className="hidden sm:inline">Scan QR</span>
          </Button>

          {/* Offline Sync Simulator */}
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleOfflineMode}
            className={`h-8 gap-1 text-xs px-2.5 rounded-full border ${
              isOffline 
                ? "bg-amber-500/10 border-amber-500/30 text-amber-400 animate-pulse" 
                : "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
            }`}
            title="Toggle Offline Inspection Mode"
          >
            {isOffline ? <WifiOff className="h-3.5 w-3.5" /> : <Wifi className="h-3.5 w-3.5" />}
            <span className="hidden md:inline font-mono">
              {isOffline ? `Offline (${offlineQueueCount} queued)` : "Online Sync"}
            </span>
          </Button>

          {/* Live Notification Center Popover */}
          <NotificationCenter />

          {/* Reset Demo Data */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 text-muted-foreground hover:text-foreground hidden sm:flex"
            onClick={handleReset}
            title="Reset to Demo State"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>

          {/* Role Persona Switcher Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-9 gap-2 pl-1.5 pr-3 rounded-full border-primary/30 bg-card hover:bg-muted">
                <Avatar className="h-6 w-6">
                  <AvatarImage src={roleConfig.avatar} />
                  <AvatarFallback>{roleConfig.fallback}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col items-start text-left">
                  <span className="text-[11px] font-bold leading-tight truncate max-w-[100px] sm:max-w-[130px]">
                    {roleConfig.badge}
                  </span>
                </div>
                <Badge variant="secondary" className="hidden lg:inline text-[9px] px-1 py-0 bg-primary/10 text-primary font-mono">
                  Switch
                </Badge>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 p-2">
              <DropdownMenuLabel className="font-semibold text-xs flex items-center justify-between">
                <span>Active User Persona</span>
                <Badge variant="outline" className="text-[10px] bg-primary/10 text-primary">
                  {roleConfig.badge}
                </Badge>
              </DropdownMenuLabel>
              <p className="px-2 text-[11px] text-muted-foreground pb-2">{roleConfig.name}</p>
              <DropdownMenuSeparator />

              <DropdownMenuLabel className="text-xs font-semibold text-muted-foreground">
                Switch Role (Demo Simulator):
              </DropdownMenuLabel>
              <DropdownMenuRadioGroup value={currentRole} onValueChange={(val) => handleRoleChange(val as UserRole)}>
                {(Object.keys(USER_ROLES) as UserRole[]).map((r) => {
                  const rc = USER_ROLES[r];
                  return (
                    <DropdownMenuRadioItem key={r} value={r} className="cursor-pointer py-2 items-start gap-2">
                      <Avatar className="h-6 w-6 mt-0.5">
                        <AvatarImage src={rc.avatar} />
                        <AvatarFallback>{rc.fallback}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 space-y-0.5">
                        <p className="text-xs font-bold leading-none text-foreground">{rc.badge}</p>
                        <p className="text-[10px] text-muted-foreground leading-tight">{rc.description}</p>
                      </div>
                    </DropdownMenuRadioItem>
                  );
                })}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* Quick QR Scanner Modal */}
      <QRScannerModal open={qrScannerOpen} onOpenChange={setQrScannerOpen} />
    </>
  );
}
