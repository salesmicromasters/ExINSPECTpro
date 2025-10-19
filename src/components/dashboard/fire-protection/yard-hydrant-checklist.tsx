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
import { yardHydrantChecklist } from "@/lib/data";

export function YardHydrantChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Yard Hydrant Checklist</CardTitle>
        <CardDescription>
          Weekly checks for all yard hydrants.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={yardHydrantChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
