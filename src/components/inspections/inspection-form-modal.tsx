"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
import type { Asset, AssetPhoto, InspectionChecklist } from "@/lib/types";

interface InspectionFormModalProps {
  asset?: Asset | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function InspectionFormModal({ asset: initialAsset, open, onOpenChange }: InspectionFormModalProps) {
  const { filteredAssets, addInspection } = useLocalStore();
  const { currentUser, currentRole } = useRole();
  const { toast } = useToast();

  const [selectedAssetId, setSelectedAssetId] = useState<string>(initialAsset?.id || filteredAssets[0]?.id || "");
  
  const currentAsset = filteredAssets.find(a => a.id === selectedAssetId) || initialAsset || filteredAssets[0];

  // 11-point Checklist State
  const [checklist, setChecklist] = useState<InspectionChecklist>({
    assetPresence: true,
    accessibility: true,
    pressureGauge: true,
    pressureValue: 15.0,
    safetyPin: true,
    tamperSeal: true,
    physicalDamage: false, // false = no damage (pass)
    corrosion: false, // false = no corrosion (pass)
    hoseInspection: true,
    labelInspection: true,
    mountingCondition: true,
    observationNotes: "Inspected in accordance with BIS IS 2190. All visual criteria normal.",
  });

  const [photos, setPhotos] = useState<AssetPhoto[]>([]);
  const [technicianSignature, setTechnicianSignature] = useState<string>("");

  const handleCheckboxChange = (field: keyof InspectionChecklist, value: boolean) => {
    setChecklist(prev => ({ ...prev, [field]: value }));
  };

  const isFailed = 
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

  const calculatedResult = isFailed ? "fail" : "pass";

  const handleSubmit = (isDraft: boolean = false) => {
    if (!currentAsset) return;

    if (!isDraft && !technicianSignature) {
      toast({
        title: "Signature Required",
        description: "Please sign in the technician signature box before submitting.",
        variant: "destructive"
      });
      return;
    }

    const newInspection = addInspection(
      {
        assetId: currentAsset.id,
        assetTag: currentAsset.assetTag,
        assetName: currentAsset.name,
        site: currentAsset.location.siteId,
        building: currentAsset.location.building,
        floor: currentAsset.location.floor,
        zone: currentAsset.location.zone,
        checklist,
        status: isDraft ? "draft" : "submitted",
        result: calculatedResult,
        performedBy: currentUser.name,
        technicianName: currentUser.name,
        technicianSignature,
        technicianSignedAt: new Date().toISOString().replace("T", " ").substring(0, 16),
        photos,
        completedAt: new Date().toISOString().replace("T", " ").substring(0, 16),
      },
      currentUser.name,
      currentRole
    );

    toast({
      title: isDraft ? "Inspection Saved as Draft" : "Inspection Submitted for Approval",
      description: `Inspection ${newInspection.inspectionNumber} for ${currentAsset.assetTag} logged successfully.`,
    });

    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[92vh] overflow-y-auto p-6 bg-card">
        <DialogHeader className="border-b pb-3">
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2 text-lg font-bold">
              <ClipboardCheck className="h-5 w-5 text-primary" />
              Monthly Fire Extinguisher Inspection (IS 2190)
            </DialogTitle>
            <Badge 
              variant="outline" 
              className={`text-xs uppercase font-mono font-bold ${
                calculatedResult === "pass" 
                  ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" 
                  : "bg-red-500/15 text-red-400 border-red-500/30"
              }`}
            >
              Result: {calculatedResult.toUpperCase()}
            </Badge>
          </div>
          <DialogDescription className="text-xs">
            Complete the mandatory 11-point inspection protocol, attach photo evidence, and provide digital signature.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 pt-2">
          {/* Target Asset Selector */}
          <div className="rounded-lg border p-3 bg-muted/20 space-y-2">
            <label className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
              <Flame className="h-4 w-4 text-red-500" /> Target Extinguisher
            </label>
            <Select value={selectedAssetId} onValueChange={setSelectedAssetId}>
              <SelectTrigger className="h-9 text-xs">
                <SelectValue placeholder="Select asset to inspect..." />
              </SelectTrigger>
              <SelectContent>
                {filteredAssets.map(a => (
                  <SelectItem key={a.id} value={a.id}>
                    <span className="font-mono font-bold text-primary mr-2">[{a.assetTag}]</span>
                    {a.name} • {a.location.building} ({a.capacity})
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

          {/* 11-Point BIS IS 2190 Checklist */}
          <div className="rounded-xl border p-4 bg-muted/10 space-y-3">
            <div className="flex items-center justify-between border-b pb-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
                Mandatory 11-Point Visual Inspection Protocol
              </h4>
              <span className="text-[10px] text-muted-foreground font-mono">IS 2190:2010 Cl 12.1</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {/* Check 1: Asset Presence */}
              <label className="flex items-start gap-2.5 p-2 rounded-lg border bg-background/50 hover:bg-background cursor-pointer">
                <Checkbox 
                  checked={checklist.assetPresence} 
                  onCheckedChange={(val) => handleCheckboxChange("assetPresence", !!val)} 
                  className="mt-0.5"
                />
                <div>
                  <span className="font-semibold block">1. Asset Presence Check</span>
                  <p className="text-[11px] text-muted-foreground">Extinguisher is physically present at its designated location.</p>
                </div>
              </label>

              {/* Check 2: Accessibility */}
              <label className="flex items-start gap-2.5 p-2 rounded-lg border bg-background/50 hover:bg-background cursor-pointer">
                <Checkbox 
                  checked={checklist.accessibility} 
                  onCheckedChange={(val) => handleCheckboxChange("accessibility", !!val)} 
                  className="mt-0.5"
                />
                <div>
                  <span className="font-semibold block">2. Accessibility & Clearance</span>
                  <p className="text-[11px] text-muted-foreground">Unobstructed access with minimum 1-meter clear perimeter.</p>
                </div>
              </label>

              {/* Check 3: Pressure Gauge */}
              <label className="flex items-start gap-2.5 p-2 rounded-lg border bg-background/50 hover:bg-background cursor-pointer">
                <Checkbox 
                  checked={checklist.pressureGauge} 
                  onCheckedChange={(val) => handleCheckboxChange("pressureGauge", !!val)} 
                  className="mt-0.5"
                />
                <div className="flex-1">
                  <span className="font-semibold block">3. Pressure Gauge in Green Band</span>
                  <p className="text-[11px] text-muted-foreground">Indicator needle is firmly inside the operable green sector.</p>
                  <div className="mt-1.5 flex items-center gap-2">
                    <span className="text-[10px] text-muted-foreground">Gauge Reading (bar):</span>
                    <Input 
                      type="number" 
                      step="0.1" 
                      value={checklist.pressureValue || 15}
                      onChange={(e) => setChecklist(p => ({ ...p, pressureValue: parseFloat(e.target.value) || 0 }))}
                      className="h-6 w-20 text-xs font-mono"
                    />
                  </div>
                </div>
              </label>

              {/* Check 4: Safety Pin */}
              <label className="flex items-start gap-2.5 p-2 rounded-lg border bg-background/50 hover:bg-background cursor-pointer">
                <Checkbox 
                  checked={checklist.safetyPin} 
                  onCheckedChange={(val) => handleCheckboxChange("safetyPin", !!val)} 
                  className="mt-0.5"
                />
                <div>
                  <span className="font-semibold block">4. Safety Pin Intact</span>
                  <p className="text-[11px] text-muted-foreground">Metal pull pin is securely seated in the valve lever.</p>
                </div>
              </label>

              {/* Check 5: Tamper Seal */}
              <label className="flex items-start gap-2.5 p-2 rounded-lg border bg-background/50 hover:bg-background cursor-pointer">
                <Checkbox 
                  checked={checklist.tamperSeal} 
                  onCheckedChange={(val) => handleCheckboxChange("tamperSeal", !!val)} 
                  className="mt-0.5"
                />
                <div>
                  <span className="font-semibold block">5. Tamper Seal Unbroken</span>
                  <p className="text-[11px] text-muted-foreground">Plastic tamper tie / wire lead seal is unbroken and untampered.</p>
                </div>
              </label>

              {/* Check 6: Physical Damage */}
              <label className="flex items-start gap-2.5 p-2 rounded-lg border bg-background/50 hover:bg-background cursor-pointer">
                <Checkbox 
                  checked={!checklist.physicalDamage} 
                  onCheckedChange={(val) => handleCheckboxChange("physicalDamage", !val)} 
                  className="mt-0.5"
                />
                <div>
                  <span className="font-semibold block">6. Physical Damage Free</span>
                  <p className="text-[11px] text-muted-foreground">No cylinder dents, deep gouges, deformed handles, or nozzle cracks.</p>
                </div>
              </label>

              {/* Check 7: Corrosion */}
              <label className="flex items-start gap-2.5 p-2 rounded-lg border bg-background/50 hover:bg-background cursor-pointer">
                <Checkbox 
                  checked={!checklist.corrosion} 
                  onCheckedChange={(val) => handleCheckboxChange("corrosion", !val)} 
                  className="mt-0.5"
                />
                <div>
                  <span className="font-semibold block">7. Corrosion & Rust Free</span>
                  <p className="text-[11px] text-muted-foreground">No rust or surface oxidation on cylinder body, base ring, or skirt.</p>
                </div>
              </label>

              {/* Check 8: Hose Inspection */}
              <label className="flex items-start gap-2.5 p-2 rounded-lg border bg-background/50 hover:bg-background cursor-pointer">
                <Checkbox 
                  checked={checklist.hoseInspection} 
                  onCheckedChange={(val) => handleCheckboxChange("hoseInspection", !!val)} 
                  className="mt-0.5"
                />
                <div>
                  <span className="font-semibold block">8. Hose & Horn Integrity</span>
                  <p className="text-[11px] text-muted-foreground">Discharge hose is pliable, free from dry rot, and nozzle is unobstructed.</p>
                </div>
              </label>

              {/* Check 9: Operating Label */}
              <label className="flex items-start gap-2.5 p-2 rounded-lg border bg-background/50 hover:bg-background cursor-pointer">
                <Checkbox 
                  checked={checklist.labelInspection} 
                  onCheckedChange={(val) => handleCheckboxChange("labelInspection", !!val)} 
                  className="mt-0.5"
                />
                <div>
                  <span className="font-semibold block">9. Operating Instructions Legible</span>
                  <p className="text-[11px] text-muted-foreground">PASS instructions label, BIS marking, and hazard pictograms are clear.</p>
                </div>
              </label>

              {/* Check 10: Mounting Condition */}
              <label className="flex items-start gap-2.5 p-2 rounded-lg border bg-background/50 hover:bg-background cursor-pointer">
                <Checkbox 
                  checked={checklist.mountingCondition} 
                  onCheckedChange={(val) => handleCheckboxChange("mountingCondition", !!val)} 
                  className="mt-0.5"
                />
                <div>
                  <span className="font-semibold block">10. Mounting Bracket Secure</span>
                  <p className="text-[11px] text-muted-foreground">Wall bracket or stand is firmly anchored at compliant height (1-1.5m).</p>
                </div>
              </label>
            </div>

            {/* Check 11: Observation Notes */}
            <div className="pt-2">
              <label className="text-xs font-semibold text-foreground block mb-1">
                11. Observation Notes & Defect Findings
              </label>
              <Textarea 
                value={checklist.observationNotes}
                onChange={(e) => setChecklist(p => ({ ...p, observationNotes: e.target.value }))}
                placeholder="e.g. Pressure gauge needle centered at 15.0 bar, tamper seal intact, discharge horn unobstructed, bracket secure at 1.2m height. Conforms to BIS IS 2190."
                className="text-xs h-20 resize-none"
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
              onClick={() => handleSubmit(true)}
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
                onClick={() => handleSubmit(false)}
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
