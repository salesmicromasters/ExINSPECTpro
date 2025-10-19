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
import { emergencyProceduresChecklist } from "@/lib/data";

type ChecklistCategory = "monthly" | "quarterly";

export function EmergencyProceduresChecklist() {
  const [activeTab, setActiveTab] = useState<ChecklistCategory>("monthly");

  return (
    <Card>
      <CardHeader>
        <CardTitle>Emergency Procedures Checklist</CardTitle>
        <CardDescription>
          Monthly and quarterly checks for emergency readiness.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="monthly" onValueChange={(value) => setActiveTab(value as ChecklistCategory)} className="w-full">
          <TabsList>
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
            <TabsTrigger value="quarterly">Quarterly</TabsTrigger>
          </TabsList>
          <TabsContent value="monthly">
            <Checklist items={emergencyProceduresChecklist} />
          </TabsContent>
           <TabsContent value="quarterly">
             <div className="flex items-center justify-center rounded-lg border border-dashed p-12 text-center">
                <p>Quarterly checklist for this module is coming soon.</p>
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
