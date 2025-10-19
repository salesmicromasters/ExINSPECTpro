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
import { ahuChecklist } from "@/lib/data";

export function AHUChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>AHU Checklist</CardTitle>
        <CardDescription>
          Daily checks for the Air Handling Unit.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={ahuChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
