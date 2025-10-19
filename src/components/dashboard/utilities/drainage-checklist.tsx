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
import { drainageWeeklyChecklist } from "@/lib/data";

export function DrainageChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Drainage Checklist</CardTitle>
        <CardDescription>
          Weekly checks for the drainage system.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={drainageWeeklyChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
