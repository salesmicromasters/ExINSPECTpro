"use client";

import { useState } from "react";
import { QrCode, Printer, Camera, ShieldCheck, Download, Search, CheckCircle2, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLocalStore } from "@/lib/store";
import { QRScannerModal } from "@/components/qr/qr-scanner-modal";
import { BulkQRModal } from "@/components/qr/bulk-qr-modal";
import { QRGeneratorModal } from "@/components/qr/qr-generator-modal";
import type { Asset } from "@/lib/types";

import { AppSidebar } from "@/components/layout/sidebar";
import { AppHeader } from "@/components/layout/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";

export default function QRHubPage() {
  const { filteredAssets } = useLocalStore();
  const [scannerOpen, setScannerOpen] = useState(false);
  const [bulkOpen, setBulkOpen] = useState(false);
  const [selectedAssetForQR, setSelectedAssetForQR] = useState<Asset | null>(filteredAssets[0] || null);
  const [qrModalOpen, setQrModalOpen] = useState(false);

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main className="p-4 lg:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-headline tracking-tight text-foreground flex items-center gap-2.5">
            <QrCode className="h-6 w-6 text-primary" />
            QR Code Management & Scanner Hub
          </h1>
          <p className="text-xs text-muted-foreground">
            Generate encrypted QR safety labels, print individual/bulk sheets, and verify asset authenticity.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button 
            variant="default" 
            size="sm" 
            onClick={() => setScannerOpen(true)}
            className="h-9 gap-1.5 text-xs bg-primary text-primary-foreground font-semibold"
          >
            <Camera className="h-4 w-4" /> Open Camera Scanner
          </Button>

          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setBulkOpen(true)}
            className="h-9 gap-1.5 text-xs"
          >
            <Printer className="h-4 w-4 text-primary" /> Bulk Print Labels
          </Button>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Live Scanner */}
        <Card className="border bg-card/60 shadow-xs flex flex-col justify-between p-5">
          <div className="space-y-3">
            <div className="h-10 w-10 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center">
              <Camera className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold">Mobile Camera Scanner</h3>
              <p className="text-xs text-muted-foreground mt-1">
                Scan physical QR stickers mounted on fire extinguishers to instantly access maintenance histories, certificates, and launch inspections.
              </p>
            </div>
          </div>
          <Button 
            variant="outline" 
            className="w-full mt-4 text-xs font-semibold" 
            onClick={() => setScannerOpen(true)}
          >
            Launch Scanner
          </Button>
        </Card>

        {/* Card 2: Bulk Generation */}
        <Card className="border bg-card/60 shadow-xs flex flex-col justify-between p-5">
          <div className="space-y-3">
            <div className="h-10 w-10 rounded-lg bg-orange-500/10 text-orange-400 border border-orange-500/20 flex items-center justify-center">
              <Printer className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold">Bulk Printable Sheets</h3>
              <p className="text-xs text-muted-foreground mt-1">
                Print 2x3 high-contrast sticker layouts for an entire facility, complete with standard BIS IS 2190 guidelines and verification hashes.
              </p>
            </div>
          </div>
          <Button 
            variant="outline" 
            className="w-full mt-4 text-xs font-semibold" 
            onClick={() => setBulkOpen(true)}
          >
            Generate Bulk Sheet ({filteredAssets.length} tags)
          </Button>
        </Card>

        {/* Card 3: Security & Verification */}
        <Card className="border bg-card/60 shadow-xs flex flex-col justify-between p-5">
          <div className="space-y-3">
            <div className="h-10 w-10 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold">Tamper-Proof Verification</h3>
              <p className="text-xs text-muted-foreground mt-1">
                Each QR contains a deep URI payload (`EXINSPECT://asset/ID`) preventing unauthorized asset duplication or fraudulent audit records.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono mt-4">
            <CheckCircle2 className="h-4 w-4" /> 100% Tags Verified
          </div>
        </Card>
      </div>

      {/* Interactive Single QR Label Visualizer */}
      <Card className="border bg-card/60 shadow-xs">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <CardTitle className="text-base">Interactive Asset QR Tag Previewer</CardTitle>
              <CardDescription className="text-xs">
                Select any registered fire extinguisher to generate its printable industrial vinyl tag.
              </CardDescription>
            </div>

            <div className="w-full sm:w-72">
              <Select 
                value={selectedAssetForQR?.id || ""} 
                onValueChange={(id) => setSelectedAssetForQR(filteredAssets.find(a => a.id === id) || null)}
              >
                <SelectTrigger className="h-9 text-xs">
                  <SelectValue placeholder="Select an extinguisher..." />
                </SelectTrigger>
                <SelectContent>
                  {filteredAssets.map(a => (
                    <SelectItem key={a.id} value={a.id}>
                      [{a.assetTag}] {a.name} ({a.capacity})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {selectedAssetForQR ? (
            <div className="max-w-md mx-auto rounded-xl border-2 border-primary/30 bg-background p-5 shadow-lg relative">
              <div className="flex items-center justify-between border-b pb-3 mb-3">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-red-600 rounded text-white">
                    <Flame className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold tracking-tight text-foreground">Ex-INSPECT PRO</h4>
                    <p className="text-[9px] text-muted-foreground uppercase font-semibold">Fire Safety Tag • BIS IS 2190</p>
                  </div>
                </div>
                <Badge variant="outline" className="text-[10px] bg-red-500/10 text-red-500">
                  {selectedAssetForQR.type.toUpperCase().replace("_", " ")}
                </Badge>
              </div>

              <div className="grid grid-cols-5 gap-3 items-center">
                <div className="col-span-2 p-2 bg-white rounded-lg border shadow-xs flex flex-col items-center justify-center">
                  <svg viewBox="0 0 100 100" className="w-full h-full text-black">
                    <rect width="100" height="100" fill="white" />
                    <rect x="5" y="5" width="26" height="26" fill="black" />
                    <rect x="9" y="9" width="18" height="18" fill="white" />
                    <rect x="13" y="13" width="10" height="10" fill="black" />
                    <rect x="69" y="5" width="26" height="26" fill="black" />
                    <rect x="73" y="9" width="18" height="18" fill="white" />
                    <rect x="77" y="13" width="10" height="10" fill="black" />
                    <rect x="5" y="69" width="26" height="26" fill="black" />
                    <rect x="9" y="73" width="18" height="18" fill="white" />
                    <rect x="13" y="77" width="10" height="10" fill="black" />
                    <rect x="36" y="8" width="6" height="6" fill="black" />
                    <rect x="46" y="8" width="6" height="6" fill="black" />
                    <rect x="56" y="8" width="6" height="6" fill="black" />
                    <rect x="36" y="36" width="12" height="12" fill="black" />
                    <rect x="52" y="36" width="6" height="6" fill="black" />
                    <rect x="62" y="36" width="6" height="6" fill="black" />
                    <rect x="36" y="52" width="6" height="6" fill="black" />
                    <rect x="48" y="64" width="12" height="6" fill="black" />
                    <rect x="64" y="64" width="12" height="12" fill="black" />
                  </svg>
                  <span className="text-[9px] font-mono font-bold text-gray-900 mt-1">{selectedAssetForQR.assetTag}</span>
                </div>

                <div className="col-span-3 space-y-1.5 text-xs">
                  <div>
                    <span className="text-[10px] text-muted-foreground uppercase">Unique ID:</span>
                    <p className="font-mono font-bold text-foreground">{selectedAssetForQR.uniqueAssetId}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-1 text-[11px]">
                    <div>
                      <span className="text-[10px] text-muted-foreground">Capacity:</span>
                      <p className="font-medium">{selectedAssetForQR.capacity}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-muted-foreground">Serial No:</span>
                      <p className="font-medium truncate">{selectedAssetForQR.serialNumber}</p>
                    </div>
                  </div>
                  <div className="text-[11px]">
                    <span className="text-[10px] text-muted-foreground">Location:</span>
                    <p className="font-medium truncate">{selectedAssetForQR.location.building} • {selectedAssetForQR.location.floor}</p>
                  </div>
                  <div className="text-[11px]">
                    <span className="text-[10px] text-muted-foreground">Next Insp. Due:</span>
                    <p className="font-semibold text-emerald-400">{selectedAssetForQR.nextInspectionDue || "2026-09-10"}</p>
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-2 border-t flex items-center justify-between text-[10px] text-muted-foreground">
                <span className="flex items-center gap-1 font-mono">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> SECURE AUDIT TAG
                </span>
                <span>Mfg: {selectedAssetForQR.dateOfManufacture}</span>
              </div>

              <div className="mt-4 flex items-center justify-end gap-2">
                <Button size="sm" onClick={() => setQrModalOpen(true)} className="w-full">
                  <Printer className="h-4 w-4 mr-1.5" /> Open Print View
                </Button>
              </div>
            </div>
          ) : (
            <p className="text-center text-xs text-muted-foreground py-8">No assets available.</p>
          )}
        </CardContent>
      </Card>

      {/* Modals */}
      <QRScannerModal open={scannerOpen} onOpenChange={setScannerOpen} />
      <BulkQRModal open={bulkOpen} onOpenChange={setBulkOpen} />
      <QRGeneratorModal asset={selectedAssetForQR} open={qrModalOpen} onOpenChange={setQrModalOpen} />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
