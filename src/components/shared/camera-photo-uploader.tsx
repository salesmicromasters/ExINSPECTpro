"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Camera, Image as ImageIcon, Trash2, Plus, Tag, Eye } from "lucide-react";
import type { AssetPhoto } from "@/lib/types";

interface CameraPhotoUploaderProps {
  photos: AssetPhoto[];
  onChange: (photos: AssetPhoto[]) => void;
  allowBeforeAfter?: boolean;
}

const SAMPLE_PHOTO_PRESETS = [
  {
    name: "Pressure Gauge (Normal Zone)",
    category: "gauge" as const,
    url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop&q=80",
    caption: "Pressure gauge dial in green operating zone"
  },
  {
    name: "Extinguisher Nameplate & BIS Stamp",
    category: "nameplate" as const,
    url: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=600&auto=format&fit=crop&q=80",
    caption: "BIS certification standard mark and hydro test date"
  },
  {
    name: "Before Service / Defect Finding",
    category: "before_service" as const,
    url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80",
    caption: "Mounting bracket vibration wear before repair"
  },
  {
    name: "After Service / Restored Condition",
    category: "after_service" as const,
    url: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=600&auto=format&fit=crop&q=80",
    caption: "Restored mounting and new tamper seal applied"
  }
];

export function CameraPhotoUploader({ photos, onChange, allowBeforeAfter = true }: CameraPhotoUploaderProps) {
  const [selectedCategory, setSelectedCategory] = useState<AssetPhoto["category"]>("general");
  const [caption, setCaption] = useState("");

  const handleAddSample = (preset: typeof SAMPLE_PHOTO_PRESETS[0]) => {
    const newPhoto: AssetPhoto = {
      id: `p-${Date.now()}`,
      url: preset.url,
      category: preset.category,
      caption: preset.caption,
      uploadedAt: new Date().toISOString().replace("T", " ").substring(0, 16),
      uploadedBy: "Kenji Tanaka"
    };
    onChange([...photos, newPhoto]);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const reader = new FileReader();
    reader.onload = () => {
      const newPhoto: AssetPhoto = {
        id: `p-${Date.now()}`,
        url: reader.result as string,
        category: selectedCategory,
        caption: caption || `${selectedCategory.replace("_", " ")} photo`,
        uploadedAt: new Date().toISOString().replace("T", " ").substring(0, 16),
        uploadedBy: "Kenji Tanaka"
      };
      onChange([...photos, newPhoto]);
      setCaption("");
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = (id: string) => {
    onChange(photos.filter(p => p.id !== id));
  };

  return (
    <div className="space-y-3 rounded-xl border bg-muted/20 p-4">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
          <Camera className="h-4 w-4 text-primary" />
          Photo Evidence & Inspection Attachments ({photos.length})
        </label>
        <Badge variant="outline" className="text-[10px]">
          Mobile Camera & Categorization Ready
        </Badge>
      </div>

      {/* Upload Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
        <div className="sm:col-span-4">
          <Select value={selectedCategory} onValueChange={(val: any) => setSelectedCategory(val)}>
            <SelectTrigger className="h-8 text-xs">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="general">General Evidence</SelectItem>
              <SelectItem value="before_service">Before Service Photo</SelectItem>
              <SelectItem value="after_service">After Service Photo</SelectItem>
              <SelectItem value="defect">Defect / Damage Finding</SelectItem>
              <SelectItem value="gauge">Pressure Gauge Reading</SelectItem>
              <SelectItem value="nameplate">Nameplate & BIS Stamp</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="sm:col-span-5">
          <Input 
            placeholder="Optional photo caption / notes..." 
            value={caption} 
            onChange={(e) => setCaption(e.target.value)}
            className="h-8 text-xs"
          />
        </div>

        <div className="sm:col-span-3 flex items-center gap-1">
          <label className="flex-1">
            <input 
              type="file" 
              accept="image/*" 
              capture="environment" 
              onChange={handleFileUpload} 
              className="hidden" 
            />
            <Button type="button" variant="outline" size="sm" className="w-full h-8 text-xs cursor-pointer asChild">
              <Camera className="h-3.5 w-3.5 mr-1" /> Snap / Upload
            </Button>
          </label>
        </div>
      </div>

      {/* Quick Demo Snap Presets */}
      <div className="flex flex-wrap items-center gap-1.5 pt-1">
        <span className="text-[10px] text-muted-foreground font-medium">Quick Demo Attachments:</span>
        {SAMPLE_PHOTO_PRESETS.map((preset, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleAddSample(preset)}
            className="text-[10px] px-2 py-0.5 rounded-full border bg-background hover:bg-muted text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
          >
            <Plus className="h-2.5 w-2.5" /> {preset.name}
          </button>
        ))}
      </div>

      {/* Photo Gallery Grid */}
      {photos.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {photos.map((photo) => (
            <div key={photo.id} className="relative group rounded-lg overflow-hidden border bg-background shadow-xs">
              <div className="aspect-square relative w-full overflow-hidden bg-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={photo.url} 
                  alt={photo.caption} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Badge 
                  variant="secondary" 
                  className="absolute top-1 left-1 text-[9px] capitalize px-1.5 py-0 bg-black/70 text-white backdrop-blur-xs"
                >
                  {photo.category.replace("_", " ")}
                </Badge>
                <button
                  type="button"
                  onClick={() => handleRemovePhoto(photo.id)}
                  className="absolute top-1 right-1 p-1 rounded bg-red-600/80 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-700"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
              <div className="p-1.5 text-[10px] text-muted-foreground truncate" title={photo.caption}>
                {photo.caption}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
