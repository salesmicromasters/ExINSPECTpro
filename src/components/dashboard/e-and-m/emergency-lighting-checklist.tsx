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
import { emergencyLightingChecklist } from "@/lib/data";

export function EmergencyLightingChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Emergency Lighting Checklist</CardTitle>
        <CardDescription>
          Daily checks for the Emergency Lighting.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={emergencyLightingChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
