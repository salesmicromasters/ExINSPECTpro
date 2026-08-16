"use client";

import React, { useRef, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Eraser, Check, Undo2, PenTool } from "lucide-react";

interface SignaturePadProps {
  label: string;
  onSave: (dataUrl: string) => void;
  signerName?: string;
  signerRole?: string;
  existingSignature?: string;
}

export function SignaturePad({ label, onSave, signerName, signerRole, existingSignature }: SignaturePadProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSignature, setHasSignature] = useState(!!existingSignature);
  const [signatureSaved, setSignatureSaved] = useState(!!existingSignature);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Set internal canvas width to match display width for 1:1 drawing coordinates
    const updateSize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && canvas.width !== rect.width) {
        // Save current contents if any
        const tempCanvas = document.createElement("canvas");
        tempCanvas.width = canvas.width;
        tempCanvas.height = canvas.height;
        const tempCtx = tempCanvas.getContext("2d");
        if (tempCtx) tempCtx.drawImage(canvas, 0, 0);

        canvas.width = rect.width;
        canvas.height = 110;

        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.strokeStyle = "#1e40af";
          ctx.lineWidth = 2.5;
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          if (existingSignature && existingSignature.startsWith("data:image")) {
            const img = new Image();
            img.onload = () => ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            img.src = existingSignature;
          } else if (tempCanvas.width > 0) {
            ctx.drawImage(tempCanvas, 0, 0, canvas.width, canvas.height);
          }
        }
      }
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [existingSignature]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if ("touches" in e) {
      e.preventDefault();
    }
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    setIsDrawing(true);
    setHasSignature(true);
    setSignatureSaved(false);

    const rect = canvas.getBoundingClientRect();
    const x = "touches" in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = "touches" in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if ("touches" in e) {
      e.preventDefault();
    }
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = "touches" in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = "touches" in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    handleSave();
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSignature(false);
    setSignatureSaved(false);
    onSave("");
  };

  const handleSave = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL("image/png");
    setSignatureSaved(true);
    onSave(dataUrl);
  };

  return (
    <div className="space-y-2 rounded-xl border bg-muted/20 p-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
          <PenTool className="h-3.5 w-3.5 text-primary" />
          {label}
        </label>
        <div className="flex items-center gap-2">
          {signatureSaved && (
            <span className="text-[11px] font-medium text-emerald-500 flex items-center gap-1">
              <Check className="h-3 w-3" /> Captured
            </span>
          )}
          <Button 
            type="button" 
            variant="ghost" 
            size="sm" 
            className="h-6 px-2 text-[11px] text-muted-foreground hover:text-foreground"
            onClick={handleClear}
          >
            <Eraser className="h-3 w-3 mr-1" /> Clear
          </Button>
        </div>
      </div>

      <div className="relative rounded-lg border bg-white shadow-inner overflow-hidden cursor-crosshair">
        <canvas
          ref={canvasRef}
          width={380}
          height={110}
          className="w-full h-[110px] touch-none"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
        />
        {!hasSignature && (
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            <span className="text-xs text-gray-400 font-sans italic">Sign here with mouse / finger</span>
          </div>
        )}
      </div>

      {(signerName || signerRole) && (
        <div className="flex items-center justify-between text-[10px] text-muted-foreground pt-1">
          <span>Signer: <strong className="text-foreground">{signerName || "Authorized Signatory"}</strong></span>
          <span className="font-mono">{signerRole || "Technician"}</span>
        </div>
      )}
    </div>
  );
}
