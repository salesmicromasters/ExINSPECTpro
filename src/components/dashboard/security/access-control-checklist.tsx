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
  accessControlDailyChecks,
  accessControlWeeklyChecks,
  accessControlMonthlyChecks,
} from "@/lib/data";

type ChecklistCategory = "daily" | "weekly" | "monthly";

export function AccessControlChecklist() {
  const [activeTab, setActiveTab] = useState<ChecklistCategory>("daily");

  return (
    <Card>
      <CardHeader>
        <CardTitle>Access Control Checklist</CardTitle>
        <CardDescription>
          Visitor logs, ID badges, gate permissions, and entry/exit monitoring.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="daily" onValueChange={(value) => setActiveTab(value as ChecklistCategory)} className="w-full">
          <TabsList>
            <TabsTrigger value="daily">Daily</TabsTrigger>
            <TabsTrigger value="weekly">Weekly</TabsTrigger>
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
          </TabsList>
          <TabsContent value="daily">
            <Checklist items={accessControlDailyChecks} />
          </TabsContent>
           <TabsContent value="weekly">
            <Checklist items={accessControlWeeklyChecks} />
          </TabsContent>
           <TabsContent value="monthly">
            <Checklist items={accessControlMonthlyChecks} />
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Checklist</Button>
      </CardFooter>
    </Card>
  );
}
