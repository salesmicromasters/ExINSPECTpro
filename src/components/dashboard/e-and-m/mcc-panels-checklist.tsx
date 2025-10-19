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
import { mccPanelsChecklist } from "@/lib/data";

export function MCCPanelsChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>MCC Panels Checklist</CardTitle>
        <CardDescription>
          Daily checks for the MCC Panels.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={mccPanelsChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
