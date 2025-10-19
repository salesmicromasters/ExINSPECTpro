"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { OverviewTab } from "@/components/dashboard/overview-tab";
import { FireProtectionTab } from "@/components/dashboard/fire-protection-tab";
import { GeneralAdminTab } from "./general-admin-tab";
import { HousekeepingTab } from "./housekeeping-tab";
import { SecurityTab } from "./security-tab";
import { EAndMTab } from "./e-and-m-tab";
import { HVACTab } from "./hvac-tab";
import { UtilitiesTab } from "./utilities-tab";

export function DashboardPage() {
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
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="fire">Fire Protection</TabsTrigger>
          <TabsTrigger value="admin">General Admin</TabsTrigger>
          <TabsTrigger value="housekeeping">Housekeeping</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="eandm">E & M</TabsTrigger>
          <TabsTrigger value="hvac">HVAC</TabsTrigger>
          <TabsTrigger value="utilities">Utilities</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <OverviewTab />
        </TabsContent>
        <TabsContent value="fire">
          <FireProtectionTab />
        </TabsContent>
        <TabsContent value="admin">
          <GeneralAdminTab />
        </TabsContent>
        <TabsContent value="housekeeping">
          <HousekeepingTab />
        </TabsContent>
        <TabsContent value="security">
          <SecurityTab />
        </TabsContent>
        <TabsContent value="eandm">
          <EAndMTab />
        </TabsContent>
        <TabsContent value="hvac">
          <HVACTab />
        </TabsContent>
        <TabsContent value="utilities">
          <UtilitiesTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
