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
import { sprinklerChecklist } from "@/lib/data";

export function SprinklerChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sprinkler System Checklist</CardTitle>
        <CardDescription>
          Weekly checks for the sprinkler system.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={sprinklerChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
