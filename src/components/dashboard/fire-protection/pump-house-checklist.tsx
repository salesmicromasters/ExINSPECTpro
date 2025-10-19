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
import { pumpHouseChecklist } from "@/lib/data";

export function PumpHouseChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Pump House Checklist</CardTitle>
        <CardDescription>
          Daily checks for the main fire pump house.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={pumpHouseChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
