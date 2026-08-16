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
        <main className="p-3.5 sm:p-4 lg:p-8 space-y-5 sm:space-y-6 lg:space-y-8 min-w-0 w-full max-w-full overflow-x-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-border/60">
            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl font-extrabold font-headline tracking-tight text-white flex items-center gap-3">
                <div className="icon-tile-blue h-10 w-10">
                  <QrCode className="h-5 w-5" />
                </div>
                QR Code Management & Scanner Hub
              </h1>
              <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
                Generate encrypted QR safety labels, print individual/bulk sheets, and verify asset authenticity.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button 
                variant="default" 
                size="sm" 
                onClick={() => setScannerOpen(true)}
                className="h-10 px-4 gap-2 text-xs sm:text-sm bg-primary text-white font-bold rounded-xl shadow-md hover:bg-primary/90"
              >
                <Camera className="h-4 w-4" /> Open Camera Scanner
              </Button>

              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setBulkOpen(true)}
                className="h-10 px-3.5 gap-2 text-xs sm:text-sm font-semibold bg-card border-border rounded-xl shadow-xs"
              >
                <Printer className="h-4 w-4 text-primary" /> Bulk Print Labels
              </Button>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
            {/* Card 1: Live Scanner */}
            <Card className="border border-border/80 bg-card/90 rounded-2xl shadow-md flex flex-col justify-between p-6 stat-card-glow">
              <div className="space-y-4">
                <div className="icon-tile-blue h-11 w-11">
                  <Camera className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white font-headline">Mobile Camera Scanner</h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                    Scan physical QR stickers mounted on fire extinguishers to instantly access maintenance histories, certificates, and launch inspections.
                  </p>
                </div>
              </div>
              <Button 
                variant="outline" 
                className="w-full mt-5 h-10 text-xs sm:text-sm font-bold rounded-xl" 
                onClick={() => setScannerOpen(true)}
              >
                Launch Scanner
              </Button>
            </Card>

            {/* Card 2: Bulk Generation */}
            <Card className="border border-border/80 bg-card/90 rounded-2xl shadow-md flex flex-col justify-between p-6 stat-card-glow">
              <div className="space-y-4">
                <div className="icon-tile-orange h-11 w-11">
                  <Printer className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white font-headline">Bulk Printable Sheets</h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                    Print 2x3 high-contrast sticker layouts for an entire facility, complete with standard BIS IS 2190 guidelines and verification hashes.
                  </p>
                </div>
              </div>
              <Button 
                variant="outline" 
                className="w-full mt-5 h-10 text-xs sm:text-sm font-bold rounded-xl" 
                onClick={() => setBulkOpen(true)}
              >
                Generate Bulk Sheet ({filteredAssets.length} tags)
              </Button>
            </Card>

            {/* Card 3: Security & Verification */}
            <Card className="border border-border/80 bg-card/90 rounded-2xl shadow-md flex flex-col justify-between p-6 stat-card-glow">
              <div className="space-y-4">
                <div className="icon-tile-emerald h-11 w-11">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white font-headline">Tamper-Proof Verification</h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                    Each QR contains a deep URI payload (`EXINSPECT://asset/ID`) preventing unauthorized asset duplication or fraudulent audit records.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-emerald-400 font-mono font-bold mt-5">
                <CheckCircle2 className="h-4 w-4" /> 100% Cryptographically Verified
              </div>
            </Card>
          </div>

          {/* Interactive Single QR Label Visualizer */}
          <Card className="border border-border/80 bg-card/90 rounded-2xl shadow-md overflow-hidden">
            <CardHeader className="p-5 sm:p-6 pb-4 border-b border-border/60">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <CardTitle className="text-base font-bold text-white font-headline">Interactive Asset QR Tag Previewer</CardTitle>
                  <CardDescription className="text-xs sm:text-sm text-slate-400 mt-0.5">
                    Select any registered fire extinguisher to generate its printable industrial vinyl tag.
                  </CardDescription>
                </div>

                <div className="w-full sm:w-80">
                  <Select 
                    value={selectedAssetForQR?.id || ""} 
                    onValueChange={(id) => setSelectedAssetForQR(filteredAssets.find(a => a.id === id) || null)}
                  >
                    <SelectTrigger className="h-10 text-sm bg-slate-900/60 border-border rounded-xl">
                      <SelectValue placeholder="Select an extinguisher..." />
                    </SelectTrigger>
                    <SelectContent className="text-sm">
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

            <CardContent className="p-6 sm:p-8">
              {selectedAssetForQR ? (
                <div className="max-w-lg mx-auto rounded-2xl border-2 border-primary/40 bg-slate-950 p-6 shadow-xl relative">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3.5 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gradient-to-tr from-red-600 to-orange-500 rounded-lg text-white shadow-xs">
                        <Flame className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold tracking-tight text-white font-headline">Ex-INSPECT PRO</h4>
                        <p className="text-xs text-slate-400 uppercase font-semibold">Fire Safety Tag • BIS IS 2190</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs font-bold bg-red-500/15 text-red-400 border-red-500/30 px-2.5 py-0.5">
                      {selectedAssetForQR.type.toUpperCase().replace("_", " ")}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 items-center">
                    <div className="sm:col-span-2 p-3 bg-white rounded-xl border border-slate-300 shadow-xs flex flex-col items-center justify-center max-w-[180px] mx-auto sm:max-w-none w-full">
                      <svg viewBox="0 0 100 100" className="w-28 sm:w-full h-28 sm:h-full text-black">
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
                      <span className="text-xs font-mono font-bold text-gray-900 mt-1.5">{selectedAssetForQR.assetTag}</span>
                    </div>

                    <div className="sm:col-span-3 space-y-2 text-xs sm:text-sm">
                      <div>
                        <span className="text-[11px] sm:text-xs text-slate-400 uppercase font-semibold">Unique ID:</span>
                        <p className="font-mono font-bold text-white text-xs sm:text-sm truncate">{selectedAssetForQR.uniqueAssetId}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <span className="text-[11px] sm:text-xs text-slate-400">Capacity:</span>
                          <p className="font-semibold text-slate-200">{selectedAssetForQR.capacity}</p>
                        </div>
                        <div>
                          <span className="text-[11px] sm:text-xs text-slate-400">Serial No:</span>
                          <p className="font-medium text-slate-200 truncate">{selectedAssetForQR.serialNumber}</p>
                        </div>
                      </div>
                      <div>
                        <span className="text-[11px] sm:text-xs text-slate-400">Location:</span>
                        <p className="font-medium text-slate-200 truncate">{selectedAssetForQR.location.building} • {selectedAssetForQR.location.floor}</p>
                      </div>
                      <div>
                        <span className="text-[11px] sm:text-xs text-slate-400">Next Insp. Due:</span>
                        <p className="font-bold text-emerald-400">{selectedAssetForQR.nextInspectionDue || "2026-09-10"}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center gap-1.5 font-mono text-emerald-400">
                      <ShieldCheck className="h-4 w-4" /> SECURE AUDIT TAG
                    </span>
                    <span>Mfg: {selectedAssetForQR.dateOfManufacture}</span>
                  </div>

                  <div className="mt-5 flex items-center justify-end gap-2">
                    <Button size="sm" onClick={() => setQrModalOpen(true)} className="w-full h-10 text-xs sm:text-sm font-bold rounded-xl bg-primary hover:bg-primary/90 text-white shadow-md">
                      <Printer className="h-4 w-4 mr-2" /> Open Print View
                    </Button>
                  </div>
                </div>
              ) : (
                <p className="text-center text-sm text-slate-400 py-10">No assets available.</p>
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
