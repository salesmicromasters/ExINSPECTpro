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
import { dgRoomChecklist } from "@/lib/data";

export function DGRoomChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>DG Room Checklist</CardTitle>
        <CardDescription>
          Daily checks for the DG Room.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={dgRoomChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
