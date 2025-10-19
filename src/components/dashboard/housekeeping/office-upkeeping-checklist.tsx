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
import { officeUpkeepingDaily, officeUpkeepingWeekly, officeUpkeepingMonthly } from "@/lib/data";

type ChecklistCategory = "daily" | "weekly" | "monthly";

export function OfficeUpkeepingChecklist() {
  const [activeTab, setActiveTab] = useState<ChecklistCategory>("daily");

  return (
    <Card>
      <CardHeader>
        <CardTitle>Office Upkeeping</CardTitle>
        <CardDescription>
          Daily, weekly, and monthly checks for general office maintenance.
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
            <Checklist items={officeUpkeepingDaily} />
          </TabsContent>
          <TabsContent value="weekly">
            <Checklist items={officeUpkeepingWeekly} />
          </TabsContent>
          <TabsContent value="monthly">
            <Checklist items={officeUpkeepingMonthly} />
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Checklist</Button>
      </CardFooter>
    </Card>
  );
}
