import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { alerts } from "@/lib/data";
import type { Alert } from "@/lib/types";

const severityVariant: Record<Alert["severity"], VariantProps<typeof Badge>["variant"]> = {
  critical: "destructive",
  high: "destructive",
  medium: "secondary",
  low: "outline",
};

const statusVariant: Record<Alert["status"], VariantProps<typeof Badge>["variant"]> = {
  open: "destructive",
  "in-progress": "secondary",
  closed: "default",
};

import { type VariantProps } from "class-variance-authority";

export function RecentAlerts() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Alerts</CardTitle>
        <CardDescription>A summary of recent alerts from your facility.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Severity</TableHead>
              <TableHead>Asset Code</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {alerts.map((alert) => (
              <TableRow key={alert.id}>
                <TableCell className="font-medium">{alert.title}</TableCell>
                <TableCell>
                  <Badge variant={severityVariant[alert.severity]} className="capitalize">
                    {alert.severity}
                  </Badge>
                </TableCell>
                <TableCell>{alert.assetCode}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant[alert.status]} className="capitalize">
                    {alert.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
