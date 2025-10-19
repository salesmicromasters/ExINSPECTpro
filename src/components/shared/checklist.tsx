"use client";

import { useState, type ChangeEvent } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Camera } from "lucide-react";
import type { ChecklistItem } from "@/lib/types";

interface ChecklistProps {
  items: ChecklistItem[];
}

export function Checklist({ items }: ChecklistProps) {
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
