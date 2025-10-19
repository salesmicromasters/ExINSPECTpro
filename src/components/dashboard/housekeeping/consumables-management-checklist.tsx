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
import { consumablesManagementChecklist } from "@/lib/data";

export function ConsumablesManagementChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Consumables Management</CardTitle>
        <CardDescription>
          Weekly checks to manage and log inventory for all essential consumables.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={consumablesManagementChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
