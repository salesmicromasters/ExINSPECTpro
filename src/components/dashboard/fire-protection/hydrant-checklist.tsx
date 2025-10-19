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
import { hydrantChecklist } from "@/lib/data";

export function HydrantChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Fire Hydrant Checklist</CardTitle>
        <CardDescription>
          Daily checks for all fire hydrants.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={hydrantChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
