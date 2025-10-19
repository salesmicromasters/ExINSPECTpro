import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { OverviewTab } from "@/components/dashboard/overview-tab";
import { FireProtectionTab } from "@/components/dashboard/fire-protection-tab";
import { GeneralAdminTab } from "./general-admin-tab";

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
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="housekeeping">Housekeeping</TabsTrigger>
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
        <TabsContent value="security">
          <div className="flex items-center justify-center rounded-lg border border-dashed p-12 text-center">
            <p>Security module coming soon.</p>
          </div>
        </TabsContent>
        <TabsContent value="housekeeping">
          <div className="flex items-center justify-center rounded-lg border border-dashed p-12 text-center">
            <p>Housekeeping module coming soon.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
