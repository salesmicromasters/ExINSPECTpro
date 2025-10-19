

"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Flame,
  LayoutDashboard,
  Settings,
  Shield,
  FileText,
  Building2,
  Home,
  Wrench,
  BadgeCheck,
  ClipboardList,
  Thermometer,
  Layers,
  UserPlus,
  ChevronDown,
  MapPin,
  Building,
  Landmark,
  Layers2,
  HardDrive,
  Monitor,
  User,
  LayoutGrid,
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
import { cn } from "@/lib/utils";
import { useModuleSettings } from "@/context/module-settings-context";

export function AppSidebar() {
  const [onboardOpen, setOnboardOpen] = useState(false);
  const { settings } = useModuleSettings();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <Flame className="text-primary size-8" />
          <h1 className="text-xl font-headline font-bold text-primary-foreground">
            Ex-INSPECT Pro
          </h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton href="/" asChild>
              <Link href="/">
                <LayoutDashboard />
                Dashboard
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <Collapsible open={onboardOpen} onOpenChange={setOnboardOpen}>
            <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                        <UserPlus />
                        Onboard
                        <ChevronDown className={cn("ml-auto size-4 transition-transform", onboardOpen && "rotate-180")} />
                    </SidebarMenuButton>
                </CollapsibleTrigger>
            </SidebarMenuItem>
            <CollapsibleContent>
              <SidebarMenuSub>
                <SidebarMenuSubItem>
                  <SidebarMenuSubButton href="/onboard/country"><Landmark />Country</SidebarMenuSubButton>
                </SidebarMenuSubItem>
                <SidebarMenuSubItem>
                  <SidebarMenuSubButton href="/onboard/city"><MapPin />City</SidebarMenuSubButton>
                </SidebarMenuSubItem>
                <SidebarMenuSubItem>
                  <SidebarMenuSubButton href="/onboard/facility"><Building />Facility</SidebarMenuSubButton>
                </SidebarMenuSubItem>
                 <SidebarMenuSubItem>
                  <SidebarMenuSubButton href="/onboard/building"><Building2 />Building</SidebarMenuSubButton>
                </SidebarMenuSubItem>
                <SidebarMenuSubItem>
                  <SidebarMenuSubButton href="/onboard/floor"><Layers2 />Floor</SidebarMenuSubButton>
                </SidebarMenuSubItem>
                <SidebarMenuSubItem>
                  <SidebarMenuSubButton href="/onboard/room"><LayoutGrid />Room / Zone</SidebarMenuSubButton>
                </SidebarMenuSubItem>
                <SidebarMenuSubItem>
                  <SidebarMenuSubButton href="/onboard/equipment"><HardDrive />Equipment</SidebarMenuSubButton>
                </SidebarMenuSubItem>
                <SidebarMenuSubItem>
                  <SidebarMenuSubButton href="/onboard/device"><Monitor />Device</SidebarMenuSubButton>
                </SidebarMenuSubItem>
                <SidebarMenuSubItem>
                  <SidebarMenuSubButton href="/onboard/user"><User />User</SidebarMenuSubButton>
                </SidebarMenuSubItem>
              </SidebarMenuSub>
            </CollapsibleContent>
          </Collapsible>
          <SidebarMenuItem>
            <SidebarMenuButton href="/assets" asChild>
              <Link href="/assets">
                <Building2 />
                Assets
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton href="/reports" asChild>
              <Link href="/reports">
                <FileText />
                Reports
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarGroup>
          <SidebarGroupLabel>Modules</SidebarGroupLabel>
          <SidebarMenu>
            {settings.fireProtection && (
              <SidebarMenuItem>
                <SidebarMenuButton href="/?tab=fire" asChild>
                   <Link href="/?tab=fire">
                      <Flame /> Fire Protection
                   </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}
            {settings.generalAdmin && (
              <SidebarMenuItem>
                <SidebarMenuButton href="/?tab=admin" asChild>
                  <Link href="/?tab=admin">
                    <ClipboardList /> General Admin
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}
            {settings.housekeeping && (
              <SidebarMenuItem>
                <SidebarMenuButton href="/?tab=housekeeping" asChild>
                  <Link href="/?tab=housekeeping">
                    <Home /> Housekeeping
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}
            {settings.security && (
              <SidebarMenuItem>
                <SidebarMenuButton href="/?tab=security" asChild>
                  <Link href="/?tab=security">
                    <Shield /> Security
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}
            {settings.eAndM && (
              <SidebarMenuItem>
                <SidebarMenuButton href="/?tab=eandm" asChild>
                  <Link href="/?tab=eandm">
                    <Wrench /> E & M
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}
            {settings.hvac && (
              <SidebarMenuItem>
                <SidebarMenuButton href="/?tab=hvac" asChild>
                  <Link href="/?tab=hvac">
                    <Thermometer /> HVAC
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}
            {settings.utilities && (
              <SidebarMenuItem>
                <SidebarMenuButton href="/?tab=utilities" asChild>
                  <Link href="/?tab=utilities">
                    <Layers /> Utilities
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}
             {settings.safetyAndCompliance && (
              <SidebarMenuItem>
                <SidebarMenuButton href="#">
                  <BadgeCheck /> Safety & Compliance
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <Separator className="mb-2" />
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton href="/settings" asChild>
              <Link href="/settings">
                <Settings />
                Settings
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
