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
import { ventilationFansChecklist } from "@/lib/data";

export function VentilationFansChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Ventilation Fans Checklist</CardTitle>
        <CardDescription>
          Checks for ventilation fans and ducts.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={ventilationFansChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
