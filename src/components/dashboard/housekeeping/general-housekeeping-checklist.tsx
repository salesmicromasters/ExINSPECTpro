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
import { generalHousekeepingDaily } from "@/lib/data";

type ChecklistCategory = "daily" | "weekly" | "monthly";

export function GeneralHousekeepingChecklist() {
  const [activeTab, setActiveTab] = useState<ChecklistCategory>("daily");

  return (
    <Card>
      <CardHeader>
        <CardTitle>General Housekeeping</CardTitle>
        <CardDescription>
          Daily cleaning of floors, desks, partitions, bins, common areas.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="daily" onValueChange={(value) => setActiveTab(value as ChecklistCategory)} className="w-full">
          <TabsList>
            <TabsTrigger value="daily">Daily</TabsTrigger>
            <TabsTrigger value="weekly" disabled>Weekly</TabsTrigger>
            <TabsTrigger value="monthly" disabled>Monthly</TabsTrigger>
          </TabsList>
          <TabsContent value="daily">
            <Checklist items={generalHousekeepingDaily} />
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Daily Checklist</Button>
      </CardFooter>
    </Card>
  );
}
