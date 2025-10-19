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
import { hoseReelChecklist } from "@/lib/data";

export function HoseReelChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Hose Reel Checklist</CardTitle>
        <CardDescription>
          Weekly checks for all fire hose reels.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={hoseReelChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
