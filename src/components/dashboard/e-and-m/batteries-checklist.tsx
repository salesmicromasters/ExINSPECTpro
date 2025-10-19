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
import { batteriesChecklist } from "@/lib/data";

export function BatteriesChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Batteries Checklist</CardTitle>
        <CardDescription>
          Daily checks for the Batteries.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={batteriesChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
