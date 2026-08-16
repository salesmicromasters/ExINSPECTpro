"use client";

import { useState, useRef, type ChangeEvent } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Camera, 
  Mic, 
  Trash2, 
  Play, 
  Square, 
  Languages, 
  CheckCircle2, 
  AlertTriangle, 
  Building2, 
  User, 
  Clock, 
  ArrowLeft,
  Send,
  Sparkles
} from "lucide-react";
import { SignaturePad } from "@/components/shared/signature-pad";
import { useLocalStore } from "@/lib/store";
import { useRole } from "@/context/role-context";
import { useToast } from "@/hooks/use-toast";
import { getAudioFeedback } from "@/app/actions";
import type { ChecklistItem, FacilityModuleType } from "@/lib/types";

interface SubModuleOption {
  id: string;
  name: string;
  items: ChecklistItem[];
  frequencies?: {
    daily?: ChecklistItem[];
    weekly?: ChecklistItem[];
    monthly?: ChecklistItem[];
    quarterly?: ChecklistItem[];
  };
}

interface FacilityChecklistFormProps {
  moduleType: FacilityModuleType;
  moduleTitle: string;
  subModules: SubModuleOption[];
  initialSubModuleId?: string;
  onBackToList?: () => void;
  onSubmissionSuccess?: () => void;
}

const SUPPORTED_LANGUAGES = [
  { code: "en-US", name: "English (US)" },
  { code: "hi-IN", name: "Hindi (हिंदी)" },
  { code: "te-IN", name: "Telugu (తెలుగు)" },
  { code: "ta-IN", name: "Tamil (தமிழ்)" },
  { code: "kn-IN", name: "Kannada (ಕನ್ನಡ)" },
];

export function FacilityChecklistForm({
  moduleType,
  moduleTitle,
  subModules,
  initialSubModuleId,
  onBackToList,
  onSubmissionSuccess,
}: FacilityChecklistFormProps) {
  const { submitFacilityChecklist, sites, selectedSite } = useLocalStore();
  const { currentUser, currentRole } = useRole();
  const { toast } = useToast();

  const [activeSubModuleId, setActiveSubModuleId] = useState<string>(
    initialSubModuleId || (subModules.length > 0 ? subModules[0].id : "")
  );
  const [frequency, setFrequency] = useState<"daily" | "weekly" | "monthly" | "quarterly">("daily");
  const [selectedBuilding, setSelectedBuilding] = useState<string>("");
  const [locationArea, setLocationArea] = useState<string>("");

  // Responses state
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [itemValues, setItemValues] = useState<Record<string, string>>({});
  const [itemNotes, setItemNotes] = useState<Record<string, string>>({});
  const [itemPhotos, setItemPhotos] = useState<Record<string, string | null>>({});
  const [itemAudio, setItemAudio] = useState<Record<string, { url: string; native: string; english: string } | null>>({});
  const [signature, setSignature] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Audio recording state
  const [isRecording, setIsRecording] = useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState(SUPPORTED_LANGUAGES[0].code);
  const [isProcessingAudio, setIsProcessingAudio] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  // Find active submodule
  const currentSubModule = subModules.find((sm) => sm.id === activeSubModuleId) || subModules[0];

  // Resolve checklist items based on submodule and frequency
  const activeItems: ChecklistItem[] = (() => {
    if (!currentSubModule) return [];
    if (currentSubModule.frequencies) {
      if (frequency === "daily" && currentSubModule.frequencies.daily) return currentSubModule.frequencies.daily;
      if (frequency === "weekly" && currentSubModule.frequencies.weekly) return currentSubModule.frequencies.weekly;
      if (frequency === "monthly" && currentSubModule.frequencies.monthly) return currentSubModule.frequencies.monthly;
      if (frequency === "quarterly" && currentSubModule.frequencies.quarterly) return currentSubModule.frequencies.quarterly;
    }
    return currentSubModule.items || [];
  })();

  // Current Site details
  const currentSiteObj = sites.find((s) => s.id === selectedSite) || sites[0];
  const buildings = currentSiteObj?.buildings || ["Main Building", "Utility Block", "Tower A"];

  const handleCheckboxToggle = (id: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [id]: prev[id] === undefined ? false : !prev[id], // Default is true, so first toggle makes it false (fail)
    }));
  };

  const isItemChecked = (id: string): boolean => {
    return checkedItems[id] !== undefined ? checkedItems[id] : true; // default pass
  };

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>, id: string) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setItemPhotos((prev) => ({ ...prev, [id]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const startRecording = async (id: string) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = async () => {
        setIsProcessingAudio(id);
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = async () => {
          const base64Audio = reader.result as string;
          const result = await getAudioFeedback({
            audioDataUri: base64Audio,
            languageCode: selectedLanguage,
          });

          if (result.success && result.data) {
            setItemAudio((prev) => ({
              ...prev,
              [id]: { url: URL.createObjectURL(audioBlob), ...result.data! },
            }));
          } else {
            toast({
              variant: "destructive",
              title: "Voice Transcription Failed",
              description: result.error || "Unable to transcribe audio.",
            });
          }
          setIsProcessingAudio(null);
        };
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorderRef.current.start();
      setIsRecording(id);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Microphone Access Denied",
        description: "Please allow microphone access in your browser.",
      });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(null);
    }
  };

  const handleSubmit = () => {
    if (activeItems.length === 0) {
      toast({
        variant: "destructive",
        title: "Checklist is Empty",
        description: "Please select a valid sub-module with inspection items.",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const responses = activeItems.map((item) => {
        const checked = isItemChecked(item.id);
        const val = itemValues[item.id] || "";
        const note = itemNotes[item.id] || "";
        const photo = itemPhotos[item.id] || null;
        const audio = itemAudio[item.id] || null;
        return {
          id: item.id,
          label: item.label,
          checked,
          value: val,
          notes: note,
          photoUrl: photo,
          audioFeedback: audio,
        };
      });

      const passedItems = responses.filter((r) => r.checked).length;
      const failedItems = responses.filter((r) => !r.checked).length;
      const hasDefects = failedItems > 0;

      const failedLabels = responses.filter((r) => !r.checked).map((r) => r.label);

      const submission = submitFacilityChecklist(
        {
          module: moduleType,
          moduleName: moduleTitle,
          subModuleId: currentSubModule.id,
          subModuleName: currentSubModule.name,
          frequency,
          siteId: currentSiteObj?.id || "BLR-CAMPUS",
          siteName: currentSiteObj?.name || "Bangalore Tech Campus",
          building: selectedBuilding || buildings[0],
          locationArea: locationArea || "General Area",
          submittedBy: currentUser.name,
          submittedByRole: currentRole,
          signature,
          items: responses,
          summary: {
            totalItems: responses.length,
            passedItems,
            failedItems,
            hasDefects,
            defectSummary: hasDefects ? `Failed points: ${failedLabels.join(", ")}` : undefined,
          },
        },
        currentUser.name,
        currentRole
      );

      toast({
        title: hasDefects ? "Checklist Submitted (Defect Flagged)" : "Checklist Submitted Successfully",
        description: `Reference #${submission.submissionNumber} logged for ${currentSubModule.name}.`,
      });

      if (onSubmissionSuccess) {
        onSubmissionSuccess();
      } else if (onBackToList) {
        onBackToList();
      }
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Submission Error",
        description: "Failed to submit checklist to the database.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const passedCount = activeItems.filter((i) => isItemChecked(i.id)).length;
  const failedCount = activeItems.length - passedCount;

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {onBackToList && (
            <Button variant="ghost" size="sm" onClick={onBackToList} className="h-8 px-2 gap-1 text-xs">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Submissions</span>
            </Button>
          )}
          <div>
            <h2 className="text-lg font-bold text-foreground">
              {moduleTitle} Execution Form
            </h2>
            <p className="text-xs text-muted-foreground">
              Field operator checklist with photo verification, AI voice transcription, and digital signature.
            </p>
          </div>
        </div>

        <Badge variant="outline" className="text-xs bg-primary/10 text-primary border-primary/20 w-fit">
          Operator: {currentUser.name} ({currentRole})
        </Badge>
      </div>

      <Card>
        <CardHeader className="p-4 pb-3 border-b space-y-4">
          {/* Sub-module Selection */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <Label className="text-xs font-semibold text-foreground mb-1 block">
                Sub-Module / System:
              </Label>
              <Select value={activeSubModuleId} onValueChange={setActiveSubModuleId}>
                <SelectTrigger className="h-9 text-xs">
                  <SelectValue placeholder="Select Subsystem" />
                </SelectTrigger>
                <SelectContent>
                  {subModules.map((sm) => (
                    <SelectItem key={sm.id} value={sm.id}>{sm.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-xs font-semibold text-foreground mb-1 block">
                Building & Facility:
              </Label>
              <Select value={selectedBuilding || buildings[0]} onValueChange={setSelectedBuilding}>
                <SelectTrigger className="h-9 text-xs">
                  <SelectValue placeholder="Select Building" />
                </SelectTrigger>
                <SelectContent>
                  {buildings.map((b) => (
                    <SelectItem key={b} value={b}>{b}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-xs font-semibold text-foreground mb-1 block">
                Specific Location / Bay (Optional):
              </Label>
              <Input
                placeholder="e.g. Floor 2 Server Room / Bay 3"
                value={locationArea}
                onChange={(e) => setLocationArea(e.target.value)}
                className="h-9 text-xs"
              />
            </div>
          </div>

          {/* Frequency Selector Tabs */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
            <Tabs value={frequency} onValueChange={(val) => setFrequency(val as any)} className="w-full sm:w-auto">
              <TabsList className="grid grid-cols-4 h-8 text-xs">
                <TabsTrigger value="daily" className="text-xs py-1">Daily</TabsTrigger>
                <TabsTrigger value="weekly" className="text-xs py-1">Weekly</TabsTrigger>
                <TabsTrigger value="monthly" className="text-xs py-1">Monthly</TabsTrigger>
                <TabsTrigger value="quarterly" className="text-xs py-1">Quarterly</TabsTrigger>
              </TabsList>
            </Tabs>

            {/* Language Selector for Audio */}
            <div className="flex items-center gap-2">
              <Languages className="h-4 w-4 text-muted-foreground" />
              <Label htmlFor="lang-select" className="text-xs text-muted-foreground whitespace-nowrap">
                Voice Language:
              </Label>
              <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                <SelectTrigger id="lang-select" className="h-8 text-xs w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SUPPORTED_LANGUAGES.map((l) => (
                    <SelectItem key={l.code} value={l.code}>{l.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-4 space-y-4">
          {/* Items Header */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-foreground">
              Inspection Parameters ({activeItems.length} items)
            </span>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold font-mono">
                {passedCount} Pass
              </span>
              {failedCount > 0 && (
                <span className="text-destructive font-semibold font-mono">
                  • {failedCount} Defect
                </span>
              )}
            </div>
          </div>

          {/* Checklist Items Loop */}
          <div className="space-y-3">
            {activeItems.map((item, idx) => {
              const checked = isItemChecked(item.id);
              const audioObj = itemAudio[item.id];
              const photoObj = itemPhotos[item.id];

              return (
                <div
                  key={item.id || idx}
                  className={`p-3.5 rounded-lg border transition-all space-y-3 ${
                    checked ? "bg-card border-border hover:border-primary/40" : "bg-destructive/5 border-destructive/40"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <Checkbox
                        id={item.id}
                        checked={checked}
                        onCheckedChange={() => handleCheckboxToggle(item.id)}
                        className="mt-0.5"
                      />
                      <div>
                        <Label
                          htmlFor={item.id}
                          className="text-xs font-medium text-foreground cursor-pointer leading-tight block"
                        >
                          {item.label}
                        </Label>
                        <span className="text-[10px] text-muted-foreground mt-0.5 block">
                          {checked ? "Status: Normal / Compliant" : "Status: Defect / Non-Compliant"}
                        </span>
                      </div>
                    </div>

                    <Button
                      type="button"
                      variant={checked ? "outline" : "destructive"}
                      size="sm"
                      className="h-6 px-2 text-[10px]"
                      onClick={() => handleCheckboxToggle(item.id)}
                    >
                      {checked ? "PASS" : "FAIL / DEFECT"}
                    </Button>
                  </div>

                  {/* Input fields row: Numeric/Text value & Notes */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pl-6">
                    <div>
                      <Label htmlFor={`val-${item.id}`} className="text-[11px] text-muted-foreground">
                        Measured Value / Reading (Optional):
                      </Label>
                      <Input
                        id={`val-${item.id}`}
                        placeholder="e.g. 24.5 V / 6.2 bar / 80%"
                        value={itemValues[item.id] || ""}
                        onChange={(e) => setItemValues((prev) => ({ ...prev, [item.id]: e.target.value }))}
                        className="h-8 text-xs mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor={`note-${item.id}`} className="text-[11px] text-muted-foreground">
                        Observation Notes:
                      </Label>
                      <Input
                        id={`note-${item.id}`}
                        placeholder="Add field observation or comments..."
                        value={audioObj?.english || itemNotes[item.id] || ""}
                        onChange={(e) => setItemNotes((prev) => ({ ...prev, [item.id]: e.target.value }))}
                        className="h-8 text-xs mt-1"
                      />
                    </div>
                  </div>

                  {/* Multimedia attachments: Camera and Audio Recording */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pl-6 pt-1 border-t text-xs">
                    {/* Photo Upload */}
                    <div className="flex items-center gap-3">
                      <Input
                        id={`photo-${item.id}`}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handlePhotoUpload(e, item.id)}
                      />
                      <Label
                        htmlFor={`photo-${item.id}`}
                        className="flex items-center gap-1.5 cursor-pointer text-xs text-primary hover:underline"
                      >
                        <Camera className="h-3.5 w-3.5" />
                        <span>{photoObj ? "Change Photo" : "Upload Photo Evidence"}</span>
                      </Label>

                      {photoObj && (
                        <div className="flex items-center gap-2">
                          <img
                            src={photoObj}
                            alt="Preview"
                            className="h-9 w-9 object-cover rounded border"
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 text-destructive"
                            onClick={() => setItemPhotos((p) => ({ ...p, [item.id]: null }))}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      )}
                    </div>

                    {/* Audio Recorder */}
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant={isRecording === item.id ? "destructive" : "outline"}
                        size="sm"
                        className="h-7 text-xs gap-1"
                        onClick={() => (isRecording === item.id ? stopRecording() : startRecording(item.id))}
                        disabled={isProcessingAudio === item.id || (isRecording !== null && isRecording !== item.id)}
                      >
                        {isRecording === item.id ? <Square className="h-3 w-3" /> : <Mic className="h-3 w-3" />}
                        {isRecording === item.id ? "Stop Recording" : "Voice Note"}
                      </Button>

                      {isProcessingAudio === item.id && (
                        <span className="text-[11px] text-muted-foreground animate-pulse">Transcribing...</span>
                      )}

                      {audioObj && (
                        <div className="flex items-center gap-1">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() => new Audio(audioObj.url).play()}
                          >
                            <Play className="h-3.5 w-3.5 text-primary" />
                          </Button>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-destructive"
                            onClick={() => setItemAudio((p) => ({ ...p, [item.id]: null }))}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Signature Pad Component */}
          <div className="pt-2">
            <SignaturePad
              label="Field Operator Signature"
              signerName={currentUser.name}
              signerRole={currentRole}
              onSave={setSignature}
            />
          </div>
        </CardContent>

        <CardFooter className="p-4 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-muted/20">
          <div className="text-xs text-muted-foreground">
            <span>Summary: </span>
            <strong className="text-foreground">{passedCount} Passed</strong>
            {failedCount > 0 && <strong className="text-destructive"> • {failedCount} Defect</strong>}
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            {onBackToList && (
              <Button variant="outline" size="sm" onClick={onBackToList} className="text-xs">
                Cancel
              </Button>
            )}
            <Button
              size="sm"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="w-full sm:w-auto text-xs gap-1.5 shadow-sm bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Send className="h-3.5 w-3.5" />
              {isSubmitting ? "Submitting..." : `Submit ${frequency.toUpperCase()} Checklist`}
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
