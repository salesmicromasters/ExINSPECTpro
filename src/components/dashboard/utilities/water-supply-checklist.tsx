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
import { waterSupplyDailyChecklist } from "@/lib/data";

export function WaterSupplyChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Water Supply Checklist</CardTitle>
        <CardDescription>
          Daily checks for water supply system.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={waterSupplyDailyChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
