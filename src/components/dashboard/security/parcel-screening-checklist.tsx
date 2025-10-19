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
import { parcelScreeningChecklist } from "@/lib/data";

export function ParcelScreeningChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Parcel Screening Checklist</CardTitle>
        <CardDescription>
          Checklist for screening each incoming parcel and delivery.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={parcelScreeningChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Screening Report</Button>
      </CardFooter>
    </Card>
  );
}
