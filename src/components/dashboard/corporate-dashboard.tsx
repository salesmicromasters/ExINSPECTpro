"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StatCards } from "./stats-cards";
import { ComplianceChart } from "./compliance-chart";
import { RecentAlerts } from "./recent-alerts";

export function CorporateDashboard() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight">
            Corporate Dashboard
          </h1>
          <p className="text-muted-foreground">
            A high-level overview of all facilities.
          </p>
        </div>
        <div className="flex gap-4">
          <Select defaultValue="all-countries">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select Country" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all-countries">All Countries</SelectItem>
              <SelectItem value="india">India</SelectItem>
              <SelectItem value="usa">USA</SelectItem>
              <SelectItem value="uk">United Kingdom</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="all-facilities">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select Facility" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all-facilities">All Facilities</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-3">
          <StatCards />
        </div>
        <div className="lg:col-span-2">
          <ComplianceChart />
        </div>
        <div className="lg:col-span-1">
          <RecentAlerts />
        </div>
      </div>
    </div>
  );
}
