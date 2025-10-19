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
import { coolingTowerChecklist } from "@/lib/data";

export function CoolingTowerChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Cooling Tower Checklist</CardTitle>
        <CardDescription>
          Daily checks for the Cooling Tower.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={coolingTowerChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
