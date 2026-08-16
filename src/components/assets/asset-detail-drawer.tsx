"use client";

import { useState } from "react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription 
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  Flame, 
  MapPin, 
  QrCode, 
  Calendar, 
  ShieldCheck, 
  Clock, 
  FileText, 
  Wrench, 
  Activity, 
  History, 
  Camera,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight
} from "lucide-react";
import type { Asset } from "@/lib/types";
import { QRGeneratorModal } from "@/components/qr/qr-generator-modal";
import { useRole } from "@/context/role-context";
import Link from "next/link";

interface AssetDetailDrawerProps {
  asset: Asset | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onStartInspection?: (asset: Asset) => void;
}

export function AssetDetailDrawer({ asset, open, onOpenChange, onStartInspection }: AssetDetailDrawerProps) {
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const { currentRole } = useRole();

  if (!asset) return null;

  const getStatusBadge = (status: Asset["status"]) => {
    switch (status) {
      case "active":
        return <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30">Active & Compliant</Badge>;
      case "needs_inspection":
        return <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/30">Inspection Due</Badge>;
      case "under_maintenance":
        return <Badge className="bg-blue-500/15 text-blue-400 border-blue-500/30">Under Maintenance</Badge>;
      case "condemned":
        return <Badge className="bg-red-500/15 text-red-400 border-red-500/30">Condemned</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto p-6 bg-card">
          <DialogHeader className="border-b pb-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-red-500/20 to-orange-500/20 border border-red-500/40 flex items-center justify-center text-primary">
                  <Flame className="h-6 w-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-primary px-2 py-0.5 rounded bg-primary/10 border border-primary/20">
                      {asset.assetTag}
                    </span>
                    {getStatusBadge(asset.status)}
                  </div>
                  <DialogTitle className="text-xl font-bold mt-1">{asset.name}</DialogTitle>
                  <DialogDescription className="font-mono text-xs text-muted-foreground">
                    Unique ID: {asset.uniqueAssetId} • Serial: {asset.serialNumber}
                  </DialogDescription>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setQrModalOpen(true)}
                  className="gap-1.5 text-xs"
                >
                  <QrCode className="h-4 w-4 text-primary" /> View QR Label
                </Button>
                {currentRole === "technician" && (
                  <Button 
                    size="sm" 
                    onClick={() => {
                      onOpenChange(false);
                      if (onStartInspection) onStartInspection(asset);
                    }}
                    className="gap-1.5 text-xs"
                  >
                    <CheckCircle2 className="h-4 w-4" /> Inspect Now
                  </Button>
                )}
              </div>
            </div>
          </DialogHeader>

          {/* Detailed Tabbed Information */}
          <Tabs defaultValue="specifications" className="w-full mt-2">
            <TabsList className="grid grid-cols-4 w-full">
              <TabsTrigger value="specifications" className="text-xs">Specifications</TabsTrigger>
              <TabsTrigger value="location" className="text-xs">Location & GPS</TabsTrigger>
              <TabsTrigger value="lifecycle" className="text-xs">Lifecycle Trail ({asset.lifecycle?.length || 0})</TabsTrigger>
              <TabsTrigger value="photos" className="text-xs">Evidence Photos ({asset.photos?.length || 0})</TabsTrigger>
            </TabsList>

            {/* TAB 1: Specifications */}
            <TabsContent value="specifications" className="space-y-4 pt-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="rounded-lg border p-3 bg-muted/20">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground">Extinguisher Type</span>
                  <p className="text-sm font-semibold capitalize mt-0.5">{asset.type.replace("_", " ")}</p>
                </div>
                <div className="rounded-lg border p-3 bg-muted/20">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground">Capacity</span>
                  <p className="text-sm font-semibold mt-0.5">{asset.capacity}</p>
                </div>
                <div className="rounded-lg border p-3 bg-muted/20">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground">Manufacturer</span>
                  <p className="text-sm font-semibold mt-0.5 truncate">{asset.manufacturer}</p>
                </div>
                <div className="rounded-lg border p-3 bg-muted/20">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground">Model Number</span>
                  <p className="text-sm font-semibold font-mono mt-0.5">{asset.modelNumber || "N/A"}</p>
                </div>
                <div className="rounded-lg border p-3 bg-muted/20">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground">Working Pressure</span>
                  <p className="text-sm font-semibold mt-0.5">{asset.pressureRating || "15 bar"}</p>
                </div>
                <div className="rounded-lg border p-3 bg-muted/20">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground">Test Pressure</span>
                  <p className="text-sm font-semibold mt-0.5">{asset.testPressure || "30 bar"}</p>
                </div>
              </div>

              <div className="rounded-xl border p-4 bg-muted/10 space-y-3">
                <h4 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-primary" /> Key Dates & Deadlines
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div>
                    <span className="text-[10px] text-muted-foreground">Mfg Date:</span>
                    <p className="font-medium font-mono">{asset.dateOfManufacture}</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-muted-foreground">Installation Date:</span>
                    <p className="font-medium font-mono">{asset.installationDate}</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-muted-foreground">Expiry Date:</span>
                    <p className="font-semibold text-amber-500 font-mono">{asset.expiryDate}</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-muted-foreground">Replacement Due:</span>
                    <p className="font-semibold text-red-400 font-mono">{asset.replacementDate}</p>
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
                  <div className="p-2 rounded bg-background border">
                    <span className="text-[10px] text-muted-foreground">Next Inspection Due:</span>
                    <p className="font-bold text-emerald-400 font-mono">{asset.nextInspectionDue || "2026-09-10"}</p>
                  </div>
                  <div className="p-2 rounded bg-background border">
                    <span className="text-[10px] text-muted-foreground">Next Maintenance (AMC):</span>
                    <p className="font-bold text-blue-400 font-mono">{asset.nextMaintenanceDue || "2027-03-15"}</p>
                  </div>
                  <div className="p-2 rounded bg-background border">
                    <span className="text-[10px] text-muted-foreground">Next Hydro Test (PESO):</span>
                    <p className="font-bold text-cyan-400 font-mono">{asset.nextHydroTestDue || "2028-03-15"}</p>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* TAB 2: Location & GPS */}
            <TabsContent value="location" className="space-y-4 pt-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-lg border bg-muted/20">
                  <span className="text-[10px] text-muted-foreground font-bold uppercase">Site Facility</span>
                  <p className="font-semibold text-sm mt-0.5">{asset.location.siteName}</p>
                </div>
                <div className="p-3 rounded-lg border bg-muted/20">
                  <span className="text-[10px] text-muted-foreground font-bold uppercase">Building</span>
                  <p className="font-semibold text-sm mt-0.5">{asset.location.building}</p>
                </div>
                <div className="p-3 rounded-lg border bg-muted/20">
                  <span className="text-[10px] text-muted-foreground font-bold uppercase">Floor & Zone</span>
                  <p className="font-semibold text-sm mt-0.5">{asset.location.floor} • {asset.location.zone}</p>
                </div>
              </div>

              {/* GPS Coordinates & Interactive Marker */}
              <div className="rounded-xl border p-4 bg-muted/10 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-red-500" />
                    <span className="text-xs font-bold">GPS Coordinates</span>
                  </div>
                  <Badge variant="outline" className="font-mono text-xs">
                    Lat: {asset.location.gpsCoordinates?.latitude || 12.9716}° N, Long: {asset.location.gpsCoordinates?.longitude || 77.5946}° E
                  </Badge>
                </div>

                {/* Simulated Floor Map Location Visualizer */}
                <div className="relative aspect-[16/9] w-full rounded-lg border bg-slate-950 overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
                  
                  {/* Floor Plan Blueprint Lines */}
                  <div className="absolute inset-4 border border-slate-700 rounded grid grid-cols-3 grid-rows-2 gap-2 p-2 opacity-60 pointer-events-none">
                    <div className="border border-slate-800 rounded p-1 text-[9px] text-slate-500">Zone A (Offices)</div>
                    <div className="border border-slate-800 rounded p-1 text-[9px] text-slate-500">Zone B (Server Bay)</div>
                    <div className="border border-slate-800 rounded p-1 text-[9px] text-slate-500">Zone C (HVAC)</div>
                    <div className="border border-slate-800 rounded p-1 text-[9px] text-slate-500">Main Corridor</div>
                    <div className="border border-slate-800 rounded p-1 text-[9px] text-slate-500">Stairwell 1</div>
                    <div className="border border-slate-800 rounded p-1 text-[9px] text-slate-500">Emergency Exit</div>
                  </div>

                  {/* Asset Marker */}
                  <div 
                    className="absolute z-10 flex flex-col items-center" 
                    style={{ 
                      left: `${asset.mapPosition?.x || asset.location.mapPosition?.x || 45}%`, 
                      top: `${asset.mapPosition?.y || asset.location.mapPosition?.y || 50}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                  >
                    <div className="relative">
                      <div className="h-8 w-8 rounded-full bg-red-600/30 border-2 border-red-500 flex items-center justify-center animate-ping absolute inset-0" />
                      <div className="h-8 w-8 rounded-full bg-red-600 border-2 border-white flex items-center justify-center shadow-lg text-white">
                        <Flame className="h-4 w-4" />
                      </div>
                    </div>
                    <span className="mt-1 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono font-bold text-white border border-slate-700 shadow-md">
                      {asset.assetTag}
                    </span>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* TAB 3: Asset Lifecycle Tracking */}
            <TabsContent value="lifecycle" className="space-y-4 pt-4">
              <div className="space-y-4 relative pl-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-border">
                {asset.lifecycle && asset.lifecycle.length > 0 ? (
                  asset.lifecycle.map((event) => (
                    <div key={event.id} className="relative group">
                      <div className="absolute -left-6 top-1 h-3.5 w-3.5 rounded-full border-2 border-background bg-primary shadow-xs" />
                      <div className="rounded-lg border bg-muted/20 p-3 space-y-1">
                        <div className="flex items-center justify-between">
                          <h5 className="text-xs font-bold text-foreground">{event.title}</h5>
                          <span className="text-[10px] text-muted-foreground font-mono">{event.timestamp}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">{event.description}</p>
                        <div className="flex items-center justify-between pt-1 text-[10px] text-muted-foreground">
                          <span>By: <strong className="text-foreground">{event.performedBy}</strong> ({event.performedByRole})</span>
                          {event.referenceId && (
                            <Badge variant="outline" className="text-[9px] font-mono">
                              Ref: {event.referenceId}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-muted-foreground">No lifecycle events recorded yet.</p>
                )}
              </div>
            </TabsContent>

            {/* TAB 4: Evidence Photos */}
            <TabsContent value="photos" className="space-y-4 pt-4">
              {asset.photos && asset.photos.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {asset.photos.map((photo) => (
                    <div key={photo.id} className="rounded-lg overflow-hidden border bg-background shadow-xs">
                      <div className="aspect-square relative w-full overflow-hidden bg-muted">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img 
                          src={photo.url} 
                          alt={photo.caption} 
                          className="w-full h-full object-cover" 
                        />
                        <Badge className="absolute top-1.5 left-1.5 text-[9px] capitalize bg-black/70 text-white">
                          {photo.category.replace("_", " ")}
                        </Badge>
                      </div>
                      <div className="p-2 space-y-0.5">
                        <p className="text-xs font-medium text-foreground truncate">{photo.caption}</p>
                        <p className="text-[10px] text-muted-foreground">{photo.uploadedAt} • {photo.uploadedBy}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-xs text-muted-foreground border rounded-lg border-dashed">
                  <Camera className="h-8 w-8 mx-auto mb-2 text-muted-foreground/50" />
                  No photos uploaded for this asset yet. Photos can be captured during monthly inspections or maintenance.
                </div>
              )}
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>

      {/* QR Generator Modal */}
      <QRGeneratorModal asset={asset} open={qrModalOpen} onOpenChange={setQrModalOpen} />
    </>
  );
}
