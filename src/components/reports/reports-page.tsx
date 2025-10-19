
"use client";

import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FileText } from "lucide-react";

export function ReportsPage() {
  return (
    <div>
      <div className="mb-4">
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Reports
        </h1>
        <p className="text-muted-foreground">
          View and generate reports for your facility.
        </p>
      </div>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <FileText className="h-6 w-6" />
            <CardTitle>Reports Hub</CardTitle>
          </div>
          <CardDescription>
            This section is under construction. Reports will be available here soon.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
