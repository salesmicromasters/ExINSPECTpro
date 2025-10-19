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
import { buildingPatrolsChecklist } from "@/lib/data";

export function BuildingPatrolsChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Building Patrols Checklist</CardTitle>
        <CardDescription>
          Hourly and shift-wise checks for building security.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={buildingPatrolsChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Patrol Report</Button>
      </CardFooter>
    </Card>
  );
}
