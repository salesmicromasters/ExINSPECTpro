"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LocalLanguageTextarea } from "@/components/shared/local-language-textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle2, 
  Flame, 
  Camera, 
  PenTool, 
  Save, 
  Send, 
  AlertTriangle, 
  ShieldCheck,
  ClipboardCheck
} from "lucide-react";
import { useLocalStore } from "@/lib/store";
import { useRole } from "@/context/role-context";
import { useToast } from "@/hooks/use-toast";
import { SignaturePad } from "@/components/shared/signature-pad";
import { CameraPhotoUploader } from "@/components/shared/camera-photo-uploader";
import { getExtinguisherInspectionProtocol } from "@/lib/jurisdiction-checklists";
import type { Asset, AssetPhoto, InspectionChecklist } from "@/lib/types";

interface InspectionFormModalProps {
  asset?: Asset | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function InspectionFormModal({ asset: initialAsset, open, onOpenChange }: InspectionFormModalProps) {
  const { filteredAssets, addInspection, activeJurisdiction } = useLocalStore();
  const { currentUser, currentRole, can, roleConfig } = useRole();
  const { toast } = useToast();

  const [selectedAssetId, setSelectedAssetId] = useState<string>(initialAsset?.id || filteredAssets[0]?.id || "");
  const [photos, setPhotos] = useState<AssetPhoto[]>([]);
  const [technicianSignature, setTechnicianSignature] = useState<string>("");
  
  const [checklist, setChecklist] = useState<InspectionChecklist>({
    assetPresence: true,
    accessibility: true,
    pressureGauge: true,
    pressureValue: 15.0,
    safetyPin: true,
    tamperSeal: true,
    physicalDamage: false,
    corrosion: false,
    hoseInspection: true,
    labelInspection: true,
    mountingCondition: true,
    observationNotes: "",
    observationLanguage: "en-IN"
  });

  const protocol = getExtinguisherInspectionProtocol(activeJurisdiction);
  const currentAsset = filteredAssets.find(a => a.id === selectedAssetId) || initialAsset || filteredAssets[0];

  const handleCheckboxChange = (field: keyof InspectionChecklist, value: boolean) => {
    setChecklist(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = (status: "submitted" | "draft") => {
    if (!can("create:inspection")) {
      toast({
        variant: "destructive",
        title: "Permission Denied",
        description: `Your persona (${roleConfig.badge}) cannot conduct inspections. Only Field Technicians can perform inspections.`,
      });
      return;
    }

    if (!currentAsset) return;

    if (status === "submitted" && !technicianSignature) {
      toast({
        variant: "destructive",
        title: "Signature Required",
        description: "Please provide field technician signature before submitting.",
      });
      return;
    }

    // Check if any check failed
    const hasDefects = 
      !checklist.assetPresence ||
      !checklist.accessibility ||
      !checklist.pressureGauge ||
      !checklist.safetyPin ||
      !checklist.tamperSeal ||
      checklist.physicalDamage ||
      checklist.corrosion ||
      !checklist.hoseInspection ||
      !checklist.labelInspection ||
      !checklist.mountingCondition;

    const result: "pass" | "fail" = hasDefects ? "fail" : "pass";

    addInspection({
      assetId: currentAsset.id,
      assetTag: currentAsset.assetTag,
      assetName: currentAsset.name,
      site: currentAsset.location.siteId,
      building: currentAsset.location.building,
      floor: currentAsset.location.floor,
      zone: currentAsset.location.zone || "Zone A",
      status,
      result,
      checklist,
      performedBy: currentUser.name,
      technicianName: currentUser.name,
      technicianSignature: technicianSignature || undefined,
      technicianSignedAt: new Date().toISOString().replace("T", " ").substring(0, 16),
      completedAt: new Date().toISOString().replace("T", " ").substring(0, 16),
      photos
    }, currentUser.name, currentRole);

    toast({
      title: status === "submitted" ? "Inspection Submitted for Approval" : "Draft Saved",
      description: status === "submitted" 
        ? `Inspection submitted for ${currentAsset.assetTag} under ${protocol.standardCitation}.`
        : "Inspection draft saved locally.",
    });

    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[92vh] overflow-y-auto p-4 sm:p-6">
        <DialogHeader className="border-b pb-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <DialogTitle className="flex items-center gap-2 text-base sm:text-lg font-bold">
              <ClipboardCheck className="h-5 w-5 text-primary shrink-0" />
              {protocol.protocolTitle}
            </DialogTitle>
            <Badge variant="outline" className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border-emerald-500/30">
              {activeJurisdiction.flagEmoji} {activeJurisdiction.ahj.code}
            </Badge>
          </div>
          <DialogDescription className="text-xs text-muted-foreground">
            Perform statutory verification in compliance with <strong>{protocol.codeName}</strong>.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          {/* Target Asset Selector Card */}
          <div className="rounded-xl border p-3.5 bg-muted/20 space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">
              Target Extinguisher Asset
            </label>
            <Select value={selectedAssetId} onValueChange={setSelectedAssetId}>
              <SelectTrigger className="bg-background text-xs sm:text-sm font-semibold">
                <SelectValue placeholder="Select an extinguisher" />
              </SelectTrigger>
              <SelectContent>
                {filteredAssets.map(a => (
                  <SelectItem key={a.id} value={a.id} className="text-xs">
                    🏷️ {a.assetTag} - {a.name} ({a.location.building}, {a.location.floor})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {currentAsset && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] pt-1 text-muted-foreground">
                <div><span>Unique ID:</span> <strong className="text-foreground block font-mono">{currentAsset.uniqueAssetId}</strong></div>
                <div><span>Type:</span> <strong className="text-foreground block capitalize">{currentAsset.type.replace("_", " ")}</strong></div>
                <div><span>Location:</span> <strong className="text-foreground block truncate">{currentAsset.location.building} • {currentAsset.location.floor}</strong></div>
                <div><span>Last Inspected:</span> <strong className="text-foreground block font-mono">{currentAsset.lastInspectedAt || "None"}</strong></div>
              </div>
            )}
          </div>

          {/* Dynamic 11-Point Region-Specific Checklist */}
          <div className="rounded-xl border p-4 bg-muted/10 space-y-3">
            <div className="flex items-center justify-between border-b pb-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
                Mandatory Inspection Criteria ({protocol.codeName})
              </h4>
              <span className="text-[10px] text-primary font-mono font-bold">{protocol.standardCitation}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {protocol.points.map((pt) => {
                const isChecked = pt.isNegativeCheck 
                  ? !checklist[pt.fieldKey as keyof InspectionChecklist] 
                  : !!checklist[pt.fieldKey as keyof InspectionChecklist];

                return (
                  <label 
                    key={pt.id} 
                    className={`flex items-start gap-2.5 p-2.5 rounded-lg border transition-colors cursor-pointer ${
                      isChecked ? "bg-background/60 hover:bg-background" : "bg-red-500/10 border-red-500/40"
                    }`}
                  >
                    <Checkbox 
                      checked={isChecked} 
                      onCheckedChange={(val) => {
                        const targetValue = pt.isNegativeCheck ? !val : !!val;
                        handleCheckboxChange(pt.fieldKey as keyof InspectionChecklist, targetValue);
                      }} 
                      className="mt-0.5"
                    />
                    <div className="flex-1 space-y-0.5">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-semibold text-foreground block">{pt.title}</span>
                        <span className="text-[9px] font-mono text-slate-400 shrink-0">{pt.codeCitation}</span>
                      </div>
                      <p className="text-[11px] text-muted-foreground leading-snug">{pt.description}</p>
                      
                      {pt.fieldKey === "pressureGauge" && (
                        <div className="mt-2 flex items-center gap-2 pt-1 border-t border-border/40">
                          <span className="text-[10px] text-muted-foreground font-medium">Pressure Value ({protocol.requiredGaugeUnit}):</span>
                          <Input 
                            type="number" 
                            step="0.1" 
                            value={checklist.pressureValue || protocol.defaultPressure} 
                            onChange={(e) => setChecklist(p => ({ ...p, pressureValue: parseFloat(e.target.value) || 0 }))} 
                            className="h-6 w-24 text-xs font-mono bg-slate-900/60"
                          />
                        </div>
                      )}
                    </div>
                  </label>
                );
              })}
            </div>

            {/* Check 11: Observation Notes */}
            <div className="pt-2">
              <label className="text-xs font-semibold text-foreground block mb-1">
                11. Observation Notes & Defect Findings ({activeJurisdiction.ahj.code})
              </label>
              <LocalLanguageTextarea
                value={checklist.observationNotes}
                onChange={(val) => setChecklist(p => ({ ...p, observationNotes: val }))}
                language={checklist.observationLanguage || "en-IN"}
                onLanguageChange={(lang) => setChecklist(p => ({ ...p, observationLanguage: lang }))}
                placeholder={`e.g. Operating pressure verified normal, pull pin sealed, discharge horn unobstructed, bracket firmly anchored. Conforms to ${protocol.standardCitation} and ${activeJurisdiction.ahj.name}.`}
                className="text-xs h-24 resize-none placeholder:text-slate-500"
              />
            </div>
          </div>

          {/* Photo Evidence Section */}
          <CameraPhotoUploader photos={photos} onChange={setPhotos} />

          {/* Digital Signature Pad */}
          <SignaturePad 
            label="Field Technician Digital Signature & Sign-off"
            signerName={currentUser.name}
            signerRole="Lead Inspection Technician"
            onSave={setTechnicianSignature}
          />

          {/* Action Buttons */}
          <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between border-t pt-4 gap-2.5">
            <Button 
              type="button" 
              variant="outline" 
              size="sm" 
              onClick={() => handleSave("draft")}
              className="text-xs gap-1.5 w-full sm:w-auto"
            >
              <Save className="h-4 w-4" /> Save as Draft
            </Button>

            <div className="flex flex-col xs:flex-row items-center gap-2 w-full sm:w-auto">
              <Button 
                type="button" 
                variant="outline" 
                size="sm" 
                onClick={() => onOpenChange(false)}
                className="text-xs w-full xs:w-auto"
              >
                Cancel
              </Button>
              <Button 
                type="button" 
                size="sm" 
                onClick={() => handleSave("submitted")}
                className="bg-primary text-primary-foreground text-xs gap-1.5 font-semibold w-full xs:w-auto"
              >
                <Send className="h-4 w-4" /> Submit for Approval
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
