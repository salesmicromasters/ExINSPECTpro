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
import { incidentReportingChecklist } from "@/lib/data";

export function IncidentReportingChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Incident Reporting</CardTitle>
        <CardDescription>
          Checklist for reporting a security incident upon occurrence.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={incidentReportingChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Incident Report</Button>
      </CardFooter>
    </Card>
  );
}
