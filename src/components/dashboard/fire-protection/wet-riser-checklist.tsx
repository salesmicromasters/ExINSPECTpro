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
import { wetRiserChecklist } from "@/lib/data";

export function WetRiserChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Wet Riser Checklist</CardTitle>
        <CardDescription>
          Monthly checks for the wet riser system.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={wetRiserChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
