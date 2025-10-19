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
import { fcuChecklist } from "@/lib/data";

export function FCUChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>FCU Checklist</CardTitle>
        <CardDescription>
          Daily checks for the Fan Coil Unit.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={fcuChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
