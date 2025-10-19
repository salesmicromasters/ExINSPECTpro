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
import { distributionPanelsChecklist } from "@/lib/data";

export function DistributionPanelsChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Distribution Panels Checklist</CardTitle>
        <CardDescription>
          Daily checks for the Distribution Panels.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={distributionPanelsChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
