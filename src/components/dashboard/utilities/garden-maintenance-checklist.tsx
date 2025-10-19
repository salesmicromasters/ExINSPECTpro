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
import { gardenDailyChecklist, gardenWeeklyChecklist } from "@/lib/data";

type ChecklistCategory = "daily" | "weekly";

export function GardenMaintenanceChecklist() {
  const [activeTab, setActiveTab] = useState<ChecklistCategory>("daily");

  return (
    <Card>
      <CardHeader>
        <CardTitle>Garden & Landscaping</CardTitle>
        <CardDescription>
          Daily and weekly checks for garden and landscaping maintenance.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="daily" onValueChange={(value) => setActiveTab(value as ChecklistCategory)} className="w-full">
          <TabsList>
            <TabsTrigger value="daily">Daily</TabsTrigger>
            <TabsTrigger value="weekly">Weekly</TabsTrigger>
          </TabsList>
          <TabsContent value="daily">
            <Checklist items={gardenDailyChecklist} />
          </TabsContent>
          <TabsContent value="weekly">
            <Checklist items={gardenWeeklyChecklist} />
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Checklist</Button>
      </CardFooter>
    </Card>
  );
}
