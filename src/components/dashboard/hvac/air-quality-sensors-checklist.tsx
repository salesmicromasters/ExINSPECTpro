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
import { airQualitySensorsChecklist } from "@/lib/data";

export function AirQualitySensorsChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Air Quality Sensors Checklist</CardTitle>
        <CardDescription>
          Checks for air quality sensors.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={airQualitySensorsChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
