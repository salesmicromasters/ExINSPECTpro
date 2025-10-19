"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { hydrantChecklist } from "@/lib/data";

export function HydrantChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Hydrant Inspection</CardTitle>
        <CardDescription>Asset ID: HYD-001</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4">
          {hydrantChecklist.map((item, index) => (
            <div key={item.id} className="flex items-center space-x-2 rounded-md border p-3 hover:bg-secondary/50">
              <Checkbox id={item.id} defaultChecked={index < 3} />
              <Label htmlFor={item.id} className="flex-1 cursor-pointer text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                {item.label}
              </Label>
            </div>
          ))}
        </form>
      </CardContent>
      <CardFooter>
          <Button className="w-full">Submit Inspection</Button>
      </CardFooter>
    </Card>
  );
}
