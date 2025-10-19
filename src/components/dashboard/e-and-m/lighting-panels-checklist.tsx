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
import { lightingPanelsChecklist } from "@/lib/data";

export function LightingPanelsChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Lighting Panels Checklist</CardTitle>
        <CardDescription>
          Daily checks for the Lighting Panels.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={lightingPanelsChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
