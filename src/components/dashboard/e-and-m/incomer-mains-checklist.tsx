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
import { incomerMainsChecklist } from "@/lib/data";

export function IncomerMainsChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Incomer Mains Checklist</CardTitle>
        <CardDescription>
          Daily checks for Incomer Mains.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={incomerMainsChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
