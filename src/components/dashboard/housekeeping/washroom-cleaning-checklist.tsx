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
import { washroomCleaningDaily } from "@/lib/data";

type ChecklistCategory = "daily" | "weekly" | "monthly";

export function WashroomCleaningChecklist() {
  const [activeTab, setActiveTab] = useState<ChecklistCategory>("daily");

  return (
    <Card>
      <CardHeader>
        <CardTitle>Washroom Cleaning</CardTitle>
        <CardDescription>
          Toilets, urinals, mirrors, dispensers, odor control, consumables tracking.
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
            <Checklist items={washroomCleaningDaily} />
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Daily Checklist</Button>
      </CardFooter>
    </Card>
  );
}
