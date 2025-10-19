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
import { valvesChecklist } from "@/lib/data";

export function ValvesChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Valves Checklist</CardTitle>
        <CardDescription>
          Weekly checks for all fire system valves.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={valvesChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
