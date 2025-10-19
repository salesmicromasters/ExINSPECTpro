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
import { officeUpkeepingMonthly } from "@/lib/data";

type ChecklistCategory = "daily" | "weekly" | "monthly";

export function OfficeUpkeepingChecklist() {
  const [activeTab, setActiveTab] = useState<ChecklistCategory>("monthly");

  return (
    <Card>
      <CardHeader>
        <CardTitle>Office Upkeeping</CardTitle>
        <CardDescription>
          Dusting, air fresheners, curtain/blind cleaning, furniture polish.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="monthly" onValueChange={(value) => setActiveTab(value as ChecklistCategory)} className="w-full">
          <TabsList>
            <TabsTrigger value="daily" disabled>Daily</TabsTrigger>
            <TabsTrigger value="weekly" disabled>Weekly</TabsTrigger>
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
          </TabsList>
          <TabsContent value="monthly">
            <Checklist items={officeUpkeepingMonthly} />
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Monthly Checklist</Button>
      </CardFooter>
    </Card>
  );
}
