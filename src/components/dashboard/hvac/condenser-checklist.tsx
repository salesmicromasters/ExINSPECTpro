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
import { condenserChecklist } from "@/lib/data";

export function CondenserChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Condenser Checklist</CardTitle>
        <CardDescription>
          Daily checks for the Condenser.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={condenserChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
