"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { PlusCircle, Flame, Building2, MapPin, Calendar, QrCode } from "lucide-react";
import { useLocalStore } from "@/lib/store";
import { useRole } from "@/context/role-context";
import { useToast } from "@/hooks/use-toast";
import type { Asset } from "@/lib/types";

const formSchema = z.object({
  name: z.string().min(2, "Asset name is required"),
  type: z.enum(["abc_powder", "co2", "water", "foam", "clean_agent", "wet_chemical"]),
  capacity: z.string().min(1, "Capacity is required"),
  manufacturer: z.string().min(1, "Manufacturer is required"),
  modelNumber: z.string().optional(),
  serialNumber: z.string().min(2, "Serial number is required"),
  siteId: z.string().min(1, "Site is required"),
  building: z.string().min(1, "Building is required"),
  floor: z.string().min(1, "Floor is required"),
  zone: z.string().min(1, "Zone / Room is required"),
  dateOfManufacture: z.string().min(1, "Date of manufacture is required"),
  installationDate: z.string().min(1, "Installation date is required"),
  expiryDate: z.string().min(1, "Expiry date is required"),
  replacementDate: z.string().min(1, "Replacement date is required"),
  workingPressure: z.string().default("15 bar"),
  testPressure: z.string().default("30 bar"),
});

type FormValues = z.infer<typeof formSchema>;

interface AddAssetModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddAssetModal({ open, onOpenChange }: AddAssetModalProps) {
  const { addAsset, sites } = useLocalStore();
  const { currentUser, currentRole } = useRole();
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      type: "abc_powder",
      capacity: "6kg",
      manufacturer: "Ceasefire Industries Ltd",
      modelNumber: "CF-ABC-6KG",
      serialNumber: `SN-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      siteId: sites[0]?.id || "BLR-CAMPUS",
      building: sites[0]?.buildings[0] || "Tower A - Innovation Hub",
      floor: "Floor 2",
      zone: "Main Corridor Bay 2",
      dateOfManufacture: "2024-01-15",
      installationDate: "2024-02-01",
      expiryDate: "2029-01-14",
      replacementDate: "2034-01-14",
      workingPressure: "15 bar",
      testPressure: "30 bar",
    },
  });

  const selectedSiteId = form.watch("siteId");
  const selectedSite = sites.find(s => s.id === selectedSiteId) || sites[0];

  const onSubmit = (values: FormValues) => {
    const siteObj = sites.find(s => s.id === values.siteId) || sites[0];
    const uniqueAssetId = `EX-${siteObj.code}-FE-${Math.floor(100 + Math.random() * 900)}`;
    const assetTag = `TAG-${siteObj.code.split("-")[0]}-${Math.floor(100 + Math.random() * 900)}`;

    const newAsset: Parameters<typeof addAsset>[0] = {
      uniqueAssetId,
      assetTag,
      serialNumber: values.serialNumber,
      name: values.name,
      type: values.type,
      capacity: values.capacity,
      manufacturer: values.manufacturer,
      modelNumber: values.modelNumber || "CF-STD",
      dateOfManufacture: values.dateOfManufacture,
      installationDate: values.installationDate,
      expiryDate: values.expiryDate,
      replacementDate: values.replacementDate,
      status: "active",
      location: {
        country: "India",
        city: siteObj.city,
        facility: siteObj.name,
        siteId: siteObj.id,
        siteName: siteObj.name,
        building: values.building,
        floor: values.floor,
        zone: values.zone,
        room: values.zone,
        gpsCoordinates: { latitude: 12.9716, longitude: 77.5946 },
        mapPosition: { x: 50, y: 50 }
      },
      qrCodeData: `EXINSPECT://asset/${uniqueAssetId}`,
      pressureRating: values.workingPressure,
      testPressure: values.testPressure,
      nextInspectionDue: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      nextMaintenanceDue: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      nextHydroTestDue: new Date(Date.now() + 5 * 365 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    };

    addAsset(newAsset, currentUser.name, currentRole);
    toast({
      title: "Fire Extinguisher Registered",
      description: `${newAsset.name} (${newAsset.assetTag}) created successfully.`,
    });
    form.reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-6 bg-card">
        <DialogHeader className="border-b pb-3">
          <DialogTitle className="flex items-center gap-2 text-lg font-bold">
            <PlusCircle className="h-5 w-5 text-primary" />
            Register New Fire Extinguisher Asset
          </DialogTitle>
          <DialogDescription>
            Enter complete asset specifications, dates, and location details compliant with BIS IS 2190 standards.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-2">
            {/* Section 1: Basic & Type Details */}
            <div className="rounded-lg border p-4 bg-muted/20 space-y-3">
              <h4 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                <Flame className="h-4 w-4 text-red-500" /> Extinguisher Specifications
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs">Asset Name / Description</FormLabel>
                    <FormControl><Input placeholder="e.g. Server Room ABC Powder" className="h-8 text-xs" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="type" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs">Extinguisher Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger className="h-8 text-xs"><SelectValue placeholder="Select type" /></SelectTrigger></FormControl>
                      <SelectContent>
                        <SelectItem value="abc_powder">ABC Dry Chemical Powder</SelectItem>
                        <SelectItem value="co2">CO2 (Carbon Dioxide)</SelectItem>
                        <SelectItem value="water">Water (Class A)</SelectItem>
                        <SelectItem value="foam">AFFF Mechanical Foam</SelectItem>
                        <SelectItem value="clean_agent">Clean Agent (FE-36 / Novec)</SelectItem>
                        <SelectItem value="wet_chemical">Wet Chemical (Class K Kitchen)</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="capacity" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs">Capacity</FormLabel>
                    <FormControl><Input placeholder="e.g. 6kg, 4.5kg, 9L" className="h-8 text-xs" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="serialNumber" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs">Serial Number (Cylinder Stamped)</FormLabel>
                    <FormControl><Input placeholder="e.g. SN-2024-ABC-9912" className="h-8 text-xs font-mono" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="manufacturer" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs">Manufacturer</FormLabel>
                    <FormControl><Input placeholder="e.g. Ceasefire Industries" className="h-8 text-xs" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="modelNumber" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs">Model Number</FormLabel>
                    <FormControl><Input placeholder="e.g. CF-ABC-6KG-PRO" className="h-8 text-xs font-mono" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>
            </div>

            {/* Section 2: Location Details */}
            <div className="rounded-lg border p-4 bg-muted/20 space-y-3">
              <h4 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-blue-500" /> Location Details
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FormField control={form.control} name="siteId" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs">Facility Site</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger className="h-8 text-xs"><SelectValue placeholder="Select site" /></SelectTrigger></FormControl>
                      <SelectContent>
                        {sites.map(s => (
                          <SelectItem key={s.id} value={s.id}>{s.name} ({s.city})</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="building" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs">Building</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger className="h-8 text-xs"><SelectValue placeholder="Select building" /></SelectTrigger></FormControl>
                      <SelectContent>
                        {selectedSite.buildings.map(b => (
                          <SelectItem key={b} value={b}>{b}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="floor" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs">Floor</FormLabel>
                    <FormControl><Input placeholder="e.g. Ground Floor, Floor 3" className="h-8 text-xs" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="zone" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs">Zone / Room / Pillar</FormLabel>
                    <FormControl><Input placeholder="e.g. Server Bay 302, Pillar P-14" className="h-8 text-xs" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>
            </div>

            {/* Section 3: Dates & Lifecycle Milestones */}
            <div className="rounded-lg border p-4 bg-muted/20 space-y-3">
              <h4 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-amber-500" /> Compliance Dates & Lifecycle
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <FormField control={form.control} name="dateOfManufacture" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[11px]">Mfg Date</FormLabel>
                    <FormControl><Input type="date" className="h-8 text-xs" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="installationDate" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[11px]">Install Date</FormLabel>
                    <FormControl><Input type="date" className="h-8 text-xs" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="expiryDate" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[11px]">Expiry Date</FormLabel>
                    <FormControl><Input type="date" className="h-8 text-xs" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="replacementDate" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[11px]">Replacement Date</FormLabel>
                    <FormControl><Input type="date" className="h-8 text-xs" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <Button type="button" variant="outline" size="sm" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button type="submit" size="sm" className="bg-primary text-primary-foreground">
                <PlusCircle className="h-4 w-4 mr-1.5" /> Save & Tag Asset
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
