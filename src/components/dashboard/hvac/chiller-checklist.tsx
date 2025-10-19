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
import { chillerChecklist } from "@/lib/data";

export function ChillerChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Chiller Checklist</CardTitle>
        <CardDescription>
          Daily checks for the Chiller.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={chillerChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
