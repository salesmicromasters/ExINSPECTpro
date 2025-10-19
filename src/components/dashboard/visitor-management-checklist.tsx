"use client";

import { useState, type ChangeEvent } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Camera } from "lucide-react";
import {
  visitorDailyChecks,
  visitorWeeklyChecks,
  visitorMonthlyChecks,
} from "@/lib/data";
import type { ChecklistItem } from "@/lib/types";

type ChecklistCategory = "daily" | "weekly" | "monthly" | "quarterly" | "annual";

interface ChecklistProps {
  items: ChecklistItem[];
}

function Checklist({ items }: ChecklistProps) {
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [photos, setPhotos] = useState<Record<string, string | null>>({});

  const handleNoteChange = (id: string, value: string) => {
    setNotes((prev) => ({ ...prev, [id]: value }));
  };

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>, id: string) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotos((prev) => ({ ...prev, [id]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div
          key={item.id}
          className="rounded-lg border p-4 space-y-4 hover:bg-secondary/50"
        >
          <div className="flex items-start space-x-3">
            <Checkbox id={item.id} className="mt-1" />
            <Label htmlFor={item.id} className="flex-1 text-sm font-medium">
              {item.label}
            </Label>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-7">
            <div>
              <Label htmlFor={`notes-${item.id}`} className="text-xs text-muted-foreground">Notes</Label>
              <Input
                id={`notes-${item.id}`}
                placeholder="Add optional notes..."
                value={notes[item.id] || ""}
                onChange={(e) => handleNoteChange(item.id, e.target.value)}
                className="h-8"
              />
            </div>
            <div className="flex items-end">
               <Input
                id={`photo-${item.id}`}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handlePhotoUpload(e, item.id)}
              />
              <Label
                htmlFor={`photo-${item.id}`}
                className="flex items-center gap-2 cursor-pointer text-sm text-primary hover:underline"
              >
                <Camera className="h-4 w-4" />
                <span>{photos[item.id] ? "Change Photo" : "Upload Photo"}</span>
              </Label>
              {photos[item.id] && (
                 <img src={photos[item.id] as string} alt="Upload preview" className="ml-4 h-12 w-12 object-cover rounded-md border" />
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function VisitorManagementChecklist() {
  const [activeTab, setActiveTab] = useState<ChecklistCategory>("daily");

  return (
    <Card>
      <CardHeader>
        <CardTitle>Visitor Management Checklist</CardTitle>
        <CardDescription>
          Ensure all visitor management tasks are completed as required.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="daily" onValueChange={(value) => setActiveTab(value as ChecklistCategory)} className="w-full">
          <TabsList>
            <TabsTrigger value="daily">Daily</TabsTrigger>
            <TabsTrigger value="weekly">Weekly</TabsTrigger>
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
            <TabsTrigger value="quarterly" disabled>Quarterly</TabsTrigger>
            <TabsTrigger value="annual" disabled>Annual</TabsTrigger>
          </TabsList>
          <TabsContent value="daily">
            <Checklist items={visitorDailyChecks} />
          </TabsContent>
          <TabsContent value="weekly">
            <Checklist items={visitorWeeklyChecks} />
          </TabsContent>
          <TabsContent value="monthly">
            <Checklist items={visitorMonthlyChecks} />
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Submit {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Checklist</Button>
      </CardFooter>
    </Card>
  );
}
