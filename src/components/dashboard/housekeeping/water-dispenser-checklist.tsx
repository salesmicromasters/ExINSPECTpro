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
import { waterDispenserWeekly } from "@/lib/data";

type ChecklistCategory = "daily" | "weekly" | "monthly";

export function WaterDispenserChecklist() {
  const [activeTab, setActiveTab] = useState<ChecklistCategory>("weekly");

  return (
    <Card>
      <CardHeader>
        <CardTitle>Water Dispenser Checks</CardTitle>
        <CardDescription>
          Exterior cleaning, flush drain, refill log, filter status.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="weekly" onValueChange={(value) => setActiveTab(value as ChecklistCategory)} className="w-full">
          <TabsList>
            <TabsTrigger value="daily" disabled>Daily</TabsTrigger>
            <TabsTrigger value="weekly">Weekly</TabsTrigger>
            <TabsTrigger value="monthly" disabled>Monthly</TabsTrigger>
          </TabsList>
          <TabsContent value="weekly">
            <Checklist items={waterDispenserWeekly} />
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Weekly Checklist</Button>
      </CardFooter>
    </Card>
  );
}
