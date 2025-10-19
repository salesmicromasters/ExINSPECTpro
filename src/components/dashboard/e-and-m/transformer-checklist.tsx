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
import { transformerChecklist } from "@/lib/data";

export function TransformerChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Transformer Checklist</CardTitle>
        <CardDescription>
          Daily checks for the Transformer.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Checklist items={transformerChecklist} />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit Checklist</Button>
      </CardFooter>
    </Card>
  );
}
