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
import { yardFacadeLightingChecklist } from "@/lib/data";

export function YardFacadeLightingChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Yard &amp; Facade Lighting Checklist</CardTitle>
        <CardDescription>
          Daily checks for the Yard &amp; Facade Lighting.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={yardFacadeLightingChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
