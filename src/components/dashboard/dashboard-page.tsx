

"use client";

import { useSearchParams } from 'next/navigation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { OverviewTab } from "@/components/dashboard/overview-tab";
import { FireProtectionTab } from "@/components/dashboard/fire-protection-tab";
import { GeneralAdminTab } from "./general-admin-tab";
import { HousekeepingTab } from "./housekeeping-tab";
import { SecurityTab } from "./security-tab";
import { EAndMTab } from "./e-and-m-tab";
import { HVACTab } from "./hvac-tab";
import { UtilitiesTab } from "./utilities-tab";
import { useModuleSettings } from "@/context/module-settings-context";
import { useUser } from "@/context/user-context";
import { CorporateDashboard } from "./corporate-dashboard";

export function DashboardPage() {
  const { settings } = useModuleSettings();
  const { hasPermission } = useUser();
  const searchParams = useSearchParams();
  const tab = searchParams.get('tab') || 'overview';


  if (hasPermission("view:corporate-dashboard")) {
    return <CorporateDashboard />;
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Facility Manager Dashboard
        </h1>
        <p className="text-muted-foreground">
          Welcome back, here's an overview of your facility's status.
        </p>
      </div>
      <Tabs value={tab} className="w-full">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          {settings.fireProtection && <TabsTrigger value="fire" data-color="fire">Fire Protection</TabsTrigger>}
          {settings.generalAdmin && <TabsTrigger value="admin" data-color="admin">General Admin</TabsTrigger>}
          {settings.housekeeping && <TabsTrigger value="housekeeping" data-color="housekeeping">Housekeeping</TabsTrigger>}
          {settings.security && <TabsTrigger value="security" data-color="security">Security</TabsTrigger>}
          {settings.eAndM && <TabsTrigger value="eandm" data-color="eandm">E & M</TabsTrigger>}
          {settings.hvac && <TabsTrigger value="hvac" data-color="hvac">HVAC</TabsTrigger>}
          {settings.utilities && <TabsTrigger value="utilities" data-color="utilities">Utilities</TabsTrigger>}
        </TabsList>
        <TabsContent value="overview">
          <OverviewTab />
        </TabsContent>
        {settings.fireProtection && (
          <TabsContent value="fire">
            <FireProtectionTab />
          </TabsContent>
        )}
        {settings.generalAdmin && (
          <TabsContent value="admin">
            <GeneralAdminTab />
          </TabsContent>
        )}
        {settings.housekeeping && (
          <TabsContent value="housekeeping">
            <HousekeepingTab />
          </TabsContent>
        )}
        {settings.security && (
          <TabsContent value="security">
            <SecurityTab />
          </TabsContent>
        )}
        {settings.eAndM && (
          <TabsContent value="eandm">
            <EAndMTab />
          </TabsContent>
        )}
        {settings.hvac && (
          <TabsContent value="hvac">
            <HVACTab />
          </TabsContent>
        )}
        {settings.utilities && (
          <TabsContent value="utilities">
            <UtilitiesTab />
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}
