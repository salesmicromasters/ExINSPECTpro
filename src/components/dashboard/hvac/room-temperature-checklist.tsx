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
import { roomTemperatureChecklist } from "@/lib/data";

export function RoomTemperatureChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Room Temperature Checklist</CardTitle>
        <CardDescription>
          Daily checks for room temperature and climate.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={roomTemperatureChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
