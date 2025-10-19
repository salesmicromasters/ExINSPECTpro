
"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { FileText, Calendar as CalendarIcon, Download } from "lucide-react";
import { DateRange } from "react-day-picker";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

export function ReportsPage() {
    const [date, setDate] = useState<DateRange | undefined>();

  const reportPeriods = [
    "Daily",
    "Weekly",
    "Monthly",
    "Quarterly",
    "Semi-annually",
    "Yearly",
  ];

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
            <CardTitle>Report Generator</CardTitle>
          </div>
          <CardDescription>
            Select a period or date range to generate a compliance report.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
            <div className="space-y-2">
                <p className="text-sm font-medium">Select a Standard Period</p>
                <div className="flex flex-wrap gap-2">
                    {reportPeriods.map(period => (
                        <Button key={period} variant="outline">{period}</Button>
                    ))}
                </div>
            </div>
            <div className="space-y-2">
                <p className="text-sm font-medium">Or Select a Custom Date Range</p>
                 <Popover>
                    <PopoverTrigger asChild>
                    <Button
                        id="date"
                        variant={"outline"}
                        className={cn(
                        "w-[300px] justify-start text-left font-normal",
                        !date && "text-muted-foreground"
                        )}
                    >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date?.from ? (
                        date.to ? (
                            <>
                            {format(date.from, "LLL dd, y")} -{" "}
                            {format(date.to, "LLL dd, y")}
                            </>
                        ) : (
                            format(date.from, "LLL dd, y")
                        )
                        ) : (
                        <span>Pick a date range</span>
                        )}
                    </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                        initialFocus
                        mode="range"
                        defaultMonth={date?.from}
                        selected={date}
                        onSelect={setDate}
                        numberOfMonths={2}
                    />
                    </PopoverContent>
                </Popover>
            </div>
        </CardContent>
        <CardFooter>
            <Button>
                <Download className="mr-2" />
                Generate Report
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
