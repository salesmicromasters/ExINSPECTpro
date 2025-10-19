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
import { upsChecklist } from "@/lib/data";

export function UPSChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>UPS Checklist</CardTitle>
        <CardDescription>
          Daily checks for the UPS.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={upsChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
