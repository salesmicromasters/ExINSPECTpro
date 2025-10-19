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
import { perimeterChecksChecklist } from "@/lib/data";

export function PerimeterChecksChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Perimeter Checks Checklist</CardTitle>
        <CardDescription>
          Daily checks for fence, gates, and perimeter security.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={perimeterChecksChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Perimeter Audit</Button>
      </CardFooter>
    </Card>
  );
}
