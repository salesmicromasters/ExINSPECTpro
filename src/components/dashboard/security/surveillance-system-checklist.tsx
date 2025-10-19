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
import { surveillanceSystemChecklist } from "@/lib/data";

type ChecklistCategory = "weekly" | "monthly";

export function SurveillanceSystemChecklist() {
  const [activeTab, setActiveTab] = useState<ChecklistCategory>("weekly");

  return (
    <Card>
      <CardHeader>
        <CardTitle>Surveillance System Checklist</CardTitle>
        <CardDescription>
          Weekly and monthly health checks for the surveillance system.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="weekly" onValueChange={(value) => setActiveTab(value as ChecklistCategory)} className="w-full">
          <TabsList>
            <TabsTrigger value="weekly">Weekly</TabsTrigger>
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
          </TabsList>
          <TabsContent value="weekly">
            <Checklist items={surveillanceSystemChecklist} />
          </TabsContent>
          <TabsContent value="monthly">
             <div className="flex items-center justify-center rounded-lg border border-dashed p-12 text-center">
                <p>Monthly checklist for this module is coming soon.</p>
             </div>
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Report</Button>
      </CardFooter>
    </Card>
  );
}
