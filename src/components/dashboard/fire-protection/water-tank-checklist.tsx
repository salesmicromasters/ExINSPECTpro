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
import { waterTankChecklist } from "@/lib/data";

export function WaterTankChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Water Tank Checklist</CardTitle>
        <CardDescription>
          Weekly checks for the fire water storage tanks.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={waterTankChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
