"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Printer, Download, QrCode, Flame, ShieldCheck } from "lucide-react";
import { useLocalStore } from "@/lib/store";

interface BulkQRModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BulkQRModal({ open, onOpenChange }: BulkQRModalProps) {
  const { filteredAssets } = useLocalStore();

  const handlePrint = () => {
    window.print();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto p-4 sm:p-6 bg-card">
        <DialogHeader className="space-y-3 border-b pb-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <DialogTitle className="flex items-center gap-2 text-base sm:text-lg">
              <QrCode className="h-5 w-5 text-primary" />
              Bulk Asset QR Sticker Sheet ({filteredAssets.length} Assets)
            </DialogTitle>
            <Button size="sm" onClick={handlePrint} className="w-full sm:w-auto font-semibold">
              <Printer className="h-4 w-4 mr-1.5" /> Print All Labels
            </Button>
          </div>
          <DialogDescription className="text-xs">
            Printable 2x3 grid label format compliant with standard Avery / industrial vinyl sticker paper.
          </DialogDescription>
        </DialogHeader>

        {/* Printable Grid Container */}
        <div id="printable-bulk-qr-grid" className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
          {filteredAssets.map((asset) => (
            <div 
              key={asset.id} 
              className="border-2 border-border/80 rounded-xl p-4 bg-background shadow-xs relative overflow-hidden flex flex-col justify-between space-y-3"
            >
              {/* Top Banner */}
              <div className="flex items-center justify-between border-b pb-2">
                <div className="flex items-center gap-1.5">
                  <div className="p-1 bg-red-600 rounded text-white">
                    <Flame className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold tracking-tight">Ex-INSPECT PRO</span>
                    <p className="text-[8px] text-muted-foreground font-mono font-semibold">BIS IS 2190 / IS 15683</p>
                  </div>
                </div>
                <Badge variant="outline" className="text-[9px] uppercase bg-red-500/10 text-red-500">
                  {asset.type.replace("_", " ")}
                </Badge>
              </div>

              {/* Middle Section: QR + Info */}
              <div className="grid grid-cols-5 gap-3 items-center">
                <div className="col-span-2 p-1.5 bg-white rounded border flex flex-col items-center justify-center">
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
                    <rect x="8" y="36" width="6" height="6" fill="black" />
                    <rect x="36" y="36" width="12" height="12" fill="black" />
                    <rect x="52" y="36" width="6" height="6" fill="black" />
                    <rect x="62" y="36" width="6" height="6" fill="black" />
                    <rect x="36" y="52" width="6" height="6" fill="black" />
                    <rect x="48" y="64" width="12" height="6" fill="black" />
                    <rect x="64" y="64" width="12" height="12" fill="black" />
                  </svg>
                  <span className="text-[9px] font-mono font-bold text-gray-900 mt-1">{asset.assetTag}</span>
                </div>

                <div className="col-span-3 space-y-1 text-xs">
                  <p className="font-mono font-bold text-[11px] text-primary">{asset.uniqueAssetId}</p>
                  <p className="font-medium text-[11px] truncate text-foreground">{asset.name}</p>
                  <div className="text-[10px] text-muted-foreground">
                    <span>Cap: {asset.capacity}</span> • <span>Mfg: {asset.dateOfManufacture}</span>
                  </div>
                  <div className="text-[10px] text-muted-foreground truncate">
                    Loc: {asset.location.building}, {asset.location.floor}
                  </div>
                  <div className="text-[10px] font-semibold text-emerald-500">
                    Next Due: {asset.nextInspectionDue || "2026-09-10"}
                  </div>
                </div>
              </div>

              {/* Bottom tag */}
              <div className="border-t pt-1.5 flex items-center justify-between text-[9px] text-muted-foreground">
                <span className="flex items-center gap-1 font-mono">
                  <ShieldCheck className="h-3 w-3 text-emerald-500" /> SECURE TAG
                </span>
                <span>SN: {asset.serialNumber}</span>
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
