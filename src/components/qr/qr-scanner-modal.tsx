"use client";

import { useState, useEffect, useRef } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Camera, QrCode, Sparkles, CheckCircle2, Search, ArrowRight, Zap, RefreshCw } from "lucide-react";
import { useLocalStore } from "@/lib/store";
import { useRouter } from "next/navigation";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Asset } from "@/lib/types";

interface QRScannerModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAssetFound?: (asset: Asset) => void;
}

export function QRScannerModal({ open, onOpenChange, onAssetFound }: QRScannerModalProps) {
  const { assets } = useLocalStore();
  const router = useRouter();
  const [scanning, setScanning] = useState(true);
  const [scannedAsset, setScannedAsset] = useState<Asset | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let stream: MediaStream | null = null;
    if (open && cameraActive) {
      navigator.mediaDevices?.getUserMedia({ video: { facingMode: "environment" } })
        .then(s => {
          stream = s;
          if (videoRef.current) {
            videoRef.current.srcObject = s;
          }
        })
        .catch(err => {
          console.warn("Camera access not granted or unavailable, falling back to simulated scan", err);
          setCameraActive(false);
        });
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [open, cameraActive]);

  const handleSimulateScan = (asset: Asset) => {
    setScanning(false);
    setScannedAsset(asset);
  };

  const handleProceedToAsset = () => {
    if (!scannedAsset) return;
    if (onAssetFound) {
      onAssetFound(scannedAsset);
    }
    onOpenChange(false);
    router.push(`/assets?selected=${scannedAsset.uniqueAssetId}`);
  };

  const handleReset = () => {
    setScannedAsset(null);
    setScanning(true);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md p-6 bg-card">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <QrCode className="h-5 w-5 text-primary animate-pulse" />
            Industrial QR Scanner
          </DialogTitle>
          <DialogDescription>
            Point your device camera at any asset QR code or select a demo tag.
          </DialogDescription>
        </DialogHeader>

        {!scannedAsset ? (
          <div className="space-y-4">
            {/* Viewfinder simulation */}
            <div className="relative aspect-square w-full rounded-2xl border-2 border-dashed border-primary/50 bg-black/60 flex flex-col items-center justify-center overflow-hidden shadow-inner">
              {cameraActive ? (
                <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
              ) : (
                <div className="flex flex-col items-center justify-center p-6 text-center text-white/80 space-y-3">
                  <div className="relative p-6 rounded-full bg-primary/20 border border-primary/40">
                    <QrCode className="h-16 w-16 text-primary animate-bounce" />
                    <div className="absolute inset-0 border-2 border-primary/80 rounded-full animate-ping opacity-30" />
                  </div>
                  <p className="text-xs font-medium text-slate-300">
                    Scanning for BIS Safety DataMatrix / QR Tag...
                  </p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="text-xs bg-white/10 hover:bg-white/20 border-white/20 text-white"
                    onClick={() => setCameraActive(true)}
                  >
                    <Camera className="h-3.5 w-3.5 mr-1" /> Activate Camera Stream
                  </Button>
                </div>
              )}

              {/* Laser scanner line animation */}
              <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_15px_rgba(239,68,68,1)] animate-bounce" style={{ top: '45%' }} />
              
              {/* Corner brackets */}
              <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-primary" />
              <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-primary" />
              <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-primary" />
              <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-primary" />
            </div>

            {/* Quick Demo Scan Dropdown */}
            <div className="space-y-2 pt-2">
              <label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5 text-amber-500" /> Instant Demo QR Trigger (Select Tag):
              </label>
              <Select onValueChange={(val) => {
                const target = assets.find(a => a.id === val || a.uniqueAssetId === val);
                if (target) handleSimulateScan(target);
              }}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select an asset QR to scan..." />
                </SelectTrigger>
                <SelectContent>
                  {assets.map(a => (
                    <SelectItem key={a.id} value={a.id}>
                      <span className="font-mono font-bold text-primary mr-2">[{a.assetTag}]</span>
                      {a.name} ({a.capacity})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        ) : (
          /* Scanned Result Card */
          <div className="space-y-4 py-2">
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wide">QR Verified & Decoded</span>
                </div>
                <Badge variant="outline" className="text-xs font-mono font-bold bg-background">
                  {scannedAsset.assetTag}
                </Badge>
              </div>

              <div>
                <h3 className="text-base font-bold text-foreground">{scannedAsset.name}</h3>
                <p className="text-xs text-muted-foreground font-mono">{scannedAsset.uniqueAssetId}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs pt-1 border-t border-emerald-500/20">
                <div>
                  <span className="text-[10px] text-muted-foreground">Type:</span>
                  <p className="font-medium capitalize">{scannedAsset.type.replace("_", " ")} ({scannedAsset.capacity})</p>
                </div>
                <div>
                  <span className="text-[10px] text-muted-foreground">Location:</span>
                  <p className="font-medium truncate">{scannedAsset.location.building} • {scannedAsset.location.floor}</p>
                </div>
                <div>
                  <span className="text-[10px] text-muted-foreground">Status:</span>
                  <Badge variant="outline" className={`text-[10px] uppercase ${scannedAsset.status === 'active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>
                    {scannedAsset.status}
                  </Badge>
                </div>
                <div>
                  <span className="text-[10px] text-muted-foreground">Next Due:</span>
                  <p className="font-semibold text-foreground">{scannedAsset.nextInspectionDue || "2026-09-10"}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={handleReset}>
                <RefreshCw className="h-4 w-4 mr-1" /> Scan Another
              </Button>
              <Button variant="default" size="sm" onClick={handleProceedToAsset}>
                Open Asset Record <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
