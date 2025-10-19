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
import { dgTankChecklist } from "@/lib/data";

export function DGTankChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>DG Tank Checklist</CardTitle>
        <CardDescription>
          Daily checks for the DG Tank.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={dgTankChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
