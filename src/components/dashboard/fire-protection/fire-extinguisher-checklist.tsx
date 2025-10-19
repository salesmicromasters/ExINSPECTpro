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
import { fireExtinguisherChecklist } from "@/lib/data";

export function FireExtinguisherChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Fire Extinguisher Checklist</CardTitle>
        <CardDescription>
          Daily/Weekly/Monthly checks for all fire extinguishers.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={fireExtinguisherChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
