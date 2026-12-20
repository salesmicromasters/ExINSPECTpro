"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, ShieldCheck, FileCheck, Flame, Camera, PenTool, Languages } from "lucide-react";
import { getLanguageLabel } from "@/lib/languages";
import { useLocalStore } from "@/lib/store";
import { useRole } from "@/context/role-context";
import { useToast } from "@/hooks/use-toast";
import { SignaturePad } from "@/components/shared/signature-pad";
import type { Inspection } from "@/lib/types";

interface InspectionApprovalModalProps {
  inspection: Inspection | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function InspectionApprovalModal({ inspection, open, onOpenChange }: InspectionApprovalModalProps) {
  const { approveInspection } = useLocalStore();
  const { currentUser, currentRole } = useRole();
  const { toast } = useToast();

  const [managerSignature, setManagerSignature] = useState<string>("");
  const [managerNotes, setManagerNotes] = useState<string>(
    "Approved. Verified compliance with BIS IS 2190:2010 monthly inspection requirements."
  );

  if (!inspection) return null;

  const handleApprove = () => {
    approveInspection(
      inspection.id,
      currentUser.name,
      managerSignature || "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='40'><path d='M10 35 Q50 5 80 30 T115 20' stroke='darkred' fill='none' stroke-width='2'/></svg>",
      managerNotes
    );

    toast({
      title: "Inspection Approved & Certified",
      description: `Inspection ${inspection.inspectionNumber} has been approved. Certificate generated.`,
    });

    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-4 sm:p-6 bg-card">
        <DialogHeader className="border-b pb-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <DialogTitle className="flex items-center gap-2 text-base sm:text-lg font-bold">
              <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
              Manager Review & Sign-Off
            </DialogTitle>
            <Badge variant="outline" className="font-mono text-xs text-primary bg-primary/10 w-fit">
              {inspection.inspectionNumber}
            </Badge>
          </div>
          <DialogDescription className="text-xs">
            Review technician findings, verify evidence photos, and provide digital sign-off to authorize compliance certificate.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 pt-2">
          {/* Target Asset Summary */}
          <div className="rounded-lg border p-3 bg-muted/20 flex flex-col xs:flex-row xs:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] uppercase font-bold text-muted-foreground">Asset Tag & Target</span>
              <h4 className="text-sm font-bold text-foreground flex items-center gap-1.5 mt-0.5">
                <Flame className="h-4 w-4 text-red-500 shrink-0" />
                {inspection.assetName} ({inspection.assetTag})
              </h4>
              <p className="text-[11px] text-muted-foreground">
                Location: {inspection.building} • {inspection.floor} ({inspection.zone})
              </p>
            </div>
            <div className="text-left xs:text-right">
              <span className="text-[10px] uppercase font-bold text-muted-foreground">Technician Result</span>
              <Badge className={`block text-xs uppercase font-mono mt-0.5 w-fit xs:ml-auto ${
                inspection.result === "pass" ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/40" : "bg-red-500/20 text-red-400 border-red-500/40"
              }`}>
                {inspection.result}
              </Badge>
            </div>
          </div>

          {/* Checklist Summary */}
          <div className="rounded-lg border p-4 bg-muted/10 space-y-2 text-xs">
            <div className="flex items-center justify-between gap-2">
              <h5 className="font-bold text-foreground uppercase tracking-wider text-[11px]">
                Technician Observation Notes
              </h5>
              {inspection.checklist.observationLanguage && (
                <Badge variant="outline" className="text-[10px] gap-1 font-normal">
                  <Languages className="h-3 w-3 text-primary" />
                  {getLanguageLabel(inspection.checklist.observationLanguage)}
                </Badge>
              )}
            </div>
            <p className="p-2.5 rounded bg-background border text-muted-foreground italic">
              &quot;{inspection.checklist.observationNotes || "No notes logged."}&quot;
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 text-[11px]">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" /> Pressure: {inspection.checklist.pressureValue || 15} bar
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" /> Safety Pin Intact
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" /> Tamper Seal Intact
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" /> No Damage
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" /> Mounting OK
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" /> Hose Clear
              </div>
            </div>
          </div>

          {/* Technician Signature View */}
          <div className="rounded-lg border p-3 bg-muted/20 flex items-center justify-between text-xs">
            <div>
              <span className="text-[10px] text-muted-foreground">Inspected By:</span>
              <p className="font-bold text-foreground">{inspection.technicianName}</p>
              <span className="text-[10px] text-muted-foreground font-mono">{inspection.completedAt}</span>
            </div>
            {inspection.technicianSignature ? (
              <div className="p-1 bg-white rounded border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={inspection.technicianSignature} alt="Technician Signature" className="h-8 max-w-[120px] object-contain" />
              </div>
            ) : (
              <Badge variant="outline">Signed Digitally</Badge>
            )}
          </div>

          {/* Manager Approval Notes */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground">
              Manager Approval Remarks / Certificate Endorsement
            </label>
            <Textarea 
              value={managerNotes}
              onChange={(e) => setManagerNotes(e.target.value)}
              className="text-xs h-16 resize-none"
              placeholder="Enter approval authorization notes..."
            />
          </div>

          {/* Manager Digital Signature Pad */}
          <SignaturePad 
            label="Fire Safety Manager Digital Approval Signature"
            signerName={currentUser.name}
            signerRole="Fire Safety Manager / Approver"
            onSave={setManagerSignature}
          />

          {/* Action Buttons */}
          <div className="flex flex-col-reverse xs:flex-row items-center justify-end gap-2 border-t pt-4">
            <Button variant="outline" size="sm" onClick={() => onOpenChange(false)} className="text-xs w-full xs:w-auto">
              Close
            </Button>
            <Button 
              size="sm" 
              onClick={handleApprove}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs gap-1.5 font-bold w-full xs:w-auto"
            >
              <FileCheck className="h-4 w-4" /> Authorize & Issue Certificate
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
