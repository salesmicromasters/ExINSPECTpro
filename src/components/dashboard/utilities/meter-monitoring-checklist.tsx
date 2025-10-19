"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checklist } from "@/components/shared/checklist";
import { meterMonitoringMonthlyChecklist } from "@/lib/data";

export function MeterMonitoringChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Meter Monitoring Checklist</CardTitle>
        <CardDescription>
          Monthly checks for utility meters.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={meterMonitoringMonthlyChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
