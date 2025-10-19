"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Checklist } from "@/components/shared/checklist";
import {
  visitorDailyChecks,
  visitorWeeklyChecks,
  visitorMonthlyChecks,
} from "@/lib/data";

type ChecklistCategory = "daily" | "weekly" | "monthly" | "quarterly" | "annual";

export function VisitorManagementChecklist() {
  const [activeTab, setActiveTab] = useState<ChecklistCategory>("daily");

  return (
    <Card>
      <CardHeader>
        <CardTitle>Visitor Management Checklist</CardTitle>
        <CardDescription>
          Ensure all visitor management tasks are completed as required.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="daily" onValueChange={(value) => setActiveTab(value as ChecklistCategory)} className="w-full">
          <TabsList>
            <TabsTrigger value="daily">Daily</TabsTrigger>
            <TabsTrigger value="weekly">Weekly</TabsTrigger>
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
            <TabsTrigger value="quarterly" disabled>Quarterly</TabsTrigger>
            <TabsTrigger value="annual" disabled>Annual</TabsTrigger>
          </TabsList>
          <TabsContent value="daily">
            <Checklist items={visitorDailyChecks} />
          </TabsContent>
          <TabsContent value="weekly">
            <Checklist items={visitorWeeklyChecks} />
          </TabsContent>
          <TabsContent value="monthly">
            <Checklist items={visitorMonthlyChecks} />
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Checklist</Button>
      </CardFooter>
    </Card>
  );
}
