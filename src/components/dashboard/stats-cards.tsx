import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, FileDown } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export function StatCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Compliance Score
          </CardTitle>
          <span className="text-2xl">✅</span>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold font-headline">92%</div>
          <p className="text-xs text-muted-foreground">+2% from last month</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Assets Checked</CardTitle>
          <span className="text-2xl">📋</span>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold font-headline">128 / 140</div>
          <Progress value={91.4} className="mt-2 h-2" />
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Issues Flagged</CardTitle>
          <span className="text-2xl text-accent">⚠️</span>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold font-headline">12</div>
          <p className="text-xs text-muted-foreground">3 critical severity</p>
        </CardContent>
      </Card>
      <Card className="flex flex-col">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Audit Reports</CardTitle>
          <FileDown className="h-6 w-6 text-muted-foreground" />
        </CardHeader>
        <CardContent className="flex flex-1 flex-col justify-end">
            <p className="text-sm text-muted-foreground mb-2">Next audit: 25 Oct 2025</p>
            <Button>
                Download Report
                <ArrowUpRight className="ml-2 h-4 w-4"/>
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
