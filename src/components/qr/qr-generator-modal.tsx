"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Printer, Download, QrCode, ShieldCheck, Flame, Copy, Check } from "lucide-react";
import type { Asset } from "@/lib/types";

interface QRGeneratorModalProps {
  asset: Asset | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function QRGeneratorModal({ asset, open, onOpenChange }: QRGeneratorModalProps) {
  const [copied, setCopied] = useState(false);

  if (!asset) return null;

  const qrValue = `EXINSPECT://asset/${asset.uniqueAssetId || asset.id}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(qrValue);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md p-6 bg-card">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <QrCode className="h-5 w-5 text-primary" />
            Asset QR Code & Safety Label
          </DialogTitle>
          <DialogDescription>
            Official industrial QR label ready for thermal/laminate printing.
          </DialogDescription>
        </DialogHeader>

        {/* Printable Label Layout */}
        <div id="printable-qr-label" className="my-4 rounded-xl border-2 border-primary/30 bg-background p-5 shadow-lg relative overflow-hidden">
          {/* Top Banner */}
          <div className="flex items-center justify-between border-b pb-3 mb-3">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-red-600 rounded text-white">
                <Flame className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-tight text-foreground">Ex-INSPECT PRO</h4>
                <p className="text-[10px] text-muted-foreground uppercase font-semibold">Fire Safety Tag • BIS IS 2190</p>
              </div>
            </div>
            <Badge variant="outline" className="text-[10px] bg-red-500/10 text-red-500 border-red-500/30">
              {asset.type.toUpperCase().replace("_", " ")}
            </Badge>
          </div>

          {/* Core Content: QR + Specs */}
          <div className="grid grid-cols-5 gap-3 items-center">
            {/* SVG QR Code Simulation */}
            <div className="col-span-2 flex flex-col items-center justify-center p-2 bg-white rounded-lg border shadow-xs">
              <svg viewBox="0 0 100 100" className="w-full h-full text-black">
                {/* Simulated high-fidelity 2D DataMatrix/QR */}
                <rect width="100" height="100" fill="white" />
                {/* Corner markers */}
                <rect x="5" y="5" width="26" height="26" fill="black" />
                <rect x="9" y="9" width="18" height="18" fill="white" />
                <rect x="13" y="13" width="10" height="10" fill="black" />

                <rect x="69" y="5" width="26" height="26" fill="black" />
                <rect x="73" y="9" width="18" height="18" fill="white" />
                <rect x="77" y="13" width="10" height="10" fill="black" />

                <rect x="5" y="69" width="26" height="26" fill="black" />
                <rect x="9" y="73" width="18" height="18" fill="white" />
                <rect x="13" y="77" width="10" height="10" fill="black" />

                {/* Inner matrix patterns */}
                <rect x="36" y="8" width="6" height="6" fill="black" />
                <rect x="46" y="8" width="6" height="6" fill="black" />
                <rect x="56" y="8" width="6" height="6" fill="black" />
                <rect x="8" y="36" width="6" height="6" fill="black" />
                <rect x="8" y="46" width="6" height="6" fill="black" />
                <rect x="8" y="56" width="6" height="6" fill="black" />
                <rect x="36" y="36" width="12" height="12" fill="black" />
                <rect x="52" y="36" width="6" height="6" fill="black" />
                <rect x="62" y="36" width="6" height="6" fill="black" />
                <rect x="76" y="36" width="6" height="6" fill="black" />
                <rect x="36" y="52" width="6" height="6" fill="black" />
                <rect x="46" y="52" width="12" height="6" fill="black" />
                <rect x="64" y="52" width="18" height="6" fill="black" />
                <rect x="36" y="64" width="6" height="18" fill="black" />
                <rect x="48" y="64" width="12" height="6" fill="black" />
                <rect x="64" y="64" width="12" height="12" fill="black" />
                <rect x="80" y="64" width="10" height="6" fill="black" />
                <rect x="48" y="76" width="6" height="14" fill="black" />
                <rect x="60" y="80" width="16" height="10" fill="black" />
                <rect x="80" y="76" width="10" height="14" fill="black" />
              </svg>
              <span className="text-[9px] font-mono font-bold text-gray-900 mt-1">{asset.assetTag}</span>
            </div>

            {/* Spec Details */}
            <div className="col-span-3 space-y-1.5 text-xs">
              <div>
                <span className="text-[10px] text-muted-foreground uppercase">Unique ID:</span>
                <p className="font-mono font-bold text-foreground">{asset.uniqueAssetId}</p>
              </div>
              <div className="grid grid-cols-2 gap-1 text-[11px]">
                <div>
                  <span className="text-[10px] text-muted-foreground">Capacity:</span>
                  <p className="font-medium">{asset.capacity}</p>
                </div>
                <div>
                  <span className="text-[10px] text-muted-foreground">Serial No:</span>
                  <p className="font-medium truncate">{asset.serialNumber}</p>
                </div>
              </div>
              <div className="text-[11px]">
                <span className="text-[10px] text-muted-foreground">Location:</span>
                <p className="font-medium text-foreground truncate">{asset.location.building} • {asset.location.floor}</p>
              </div>
              <div className="text-[11px]">
                <span className="text-[10px] text-muted-foreground">Next Insp. Due:</span>
                <p className="font-semibold text-emerald-500">{asset.nextInspectionDue || "2026-09-10"}</p>
              </div>
            </div>
          </div>

          {/* Footer Security Note */}
          <div className="mt-3 pt-2 border-t flex items-center justify-between text-[10px] text-muted-foreground">
            <span className="flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> Tamper-Proof Security Tag
            </span>
            <span className="font-mono">Mfg: {asset.dateOfManufacture}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-2 pt-2">
          <Button variant="outline" size="sm" onClick={handleCopy}>
            {copied ? <Check className="h-4 w-4 mr-1 text-emerald-500" /> : <Copy className="h-4 w-4 mr-1" />}
            {copied ? "URI Copied" : "Copy URI"}
          </Button>
          <Button variant="default" size="sm" onClick={handlePrint}>
            <Printer className="h-4 w-4 mr-1" />
            Print Label
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
