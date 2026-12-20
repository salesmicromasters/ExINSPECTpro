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
import { getChecklistHints } from "@/lib/checklist-hints";
import { getRegionalChecklistItems } from "@/lib/jurisdiction-checklists";
import { LOCAL_LANGUAGES } from "@/lib/languages";
import { useSpeechRecognition } from "@/hooks/use-speech-recognition";
import type { ChecklistItem, FacilityModuleType } from "@/lib/types";

interface SubModuleOption {
  id: string;
  name: string;
  description?: string;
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

// Languages sourced from shared LOCAL_LANGUAGES config

export function FacilityChecklistForm({
  moduleType,
  moduleTitle,
  subModules,
  initialSubModuleId,
  onBackToList,
  onSubmissionSuccess,
}: FacilityChecklistFormProps) {
  const { submitFacilityChecklist, sites, selectedSite, activeJurisdiction } = useLocalStore();
  const { currentUser, currentRole, roleConfig } = useRole();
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
  const [selectedLanguage, setSelectedLanguage] = useState(LOCAL_LANGUAGES[0].value);
  const [isProcessingAudio, setIsProcessingAudio] = useState<string | null>(null);
  const [dictatingItemId, setDictatingItemId] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const { isRecording: isDictating, toggleRecording: toggleDictation } = useSpeechRecognition({
    language: selectedLanguage,
    onTranscript: (transcript) => {
      if (!dictatingItemId) return;
      setItemNotes((prev) => ({
        ...prev,
        [dictatingItemId]: (prev[dictatingItemId] ? `${prev[dictatingItemId]} ${transcript}` : transcript).trim(),
      }));
      setDictatingItemId(null);
    },
  });

  // Find active submodule
  const currentSubModule = subModules.find((sm) => sm.id === activeSubModuleId) || subModules[0];

  // Resolve base checklist items based on submodule and frequency
  const baseItems: ChecklistItem[] = (() => {
    if (!currentSubModule) return [];
    if (currentSubModule.frequencies) {
      if (frequency === "daily" && currentSubModule.frequencies.daily) return currentSubModule.frequencies.daily;
      if (frequency === "weekly" && currentSubModule.frequencies.weekly) return currentSubModule.frequencies.weekly;
      if (frequency === "monthly" && currentSubModule.frequencies.monthly) return currentSubModule.frequencies.monthly;
      if (frequency === "quarterly" && currentSubModule.frequencies.quarterly) return currentSubModule.frequencies.quarterly;
    }
    return currentSubModule.items || [];
  })();

  // Dynamically adapt checklist questions to active country/state/AHJ codes
  const activeItems: ChecklistItem[] = getRegionalChecklistItems(baseItems, activeJurisdiction);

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
    if (currentRole !== "technician") {
      toast({
        variant: "destructive",
        title: "Permission Denied (Role Enforcement)",
        description: `Your persona (${roleConfig.badge}) has ${roleConfig.accessLevel} access. Only certified Field Technicians can execute and submit checklists.`,
      });
      return;
    }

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
      {/* Module Title Context Header */}
      <div className="apple-card p-5 sm:p-6 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          {onBackToList && (
            <Button variant="ghost" size="icon" onClick={onBackToList} className="h-9 w-9 text-slate-300 hover:text-white rounded-xl hover:bg-white/[0.05]">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          )}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-0.5">
              <h3 className="text-base sm:text-lg font-bold font-headline text-white">
                {currentSubModule.name} Execution
              </h3>
              <Badge variant="outline" className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border-emerald-500/30">
                {activeJurisdiction.flagEmoji} {activeJurisdiction.ahj.code}
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-slate-300">
              {currentSubModule.description || "Standard operating procedure checklist."}
            </p>
          </div>
        </div>

        <span className="apple-pill bg-blue-500/10 text-blue-300 border-blue-500/25 font-mono text-xs">
          Operator: <strong className="text-white ml-1">{currentUser.name} ({currentRole})</strong>
        </span>
      </div>

      <div className="apple-card rounded-3xl overflow-hidden">
        <div className="p-5 sm:p-6 pb-4 border-b border-white/[0.08] space-y-4">
          {/* Sub-module Selection */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <Label className="text-xs sm:text-sm font-semibold text-slate-300 uppercase tracking-wider mb-1.5 block">
                Sub-Module / System:
              </Label>
              <Select value={activeSubModuleId} onValueChange={setActiveSubModuleId}>
                <SelectTrigger className="h-10 text-sm bg-white/[0.03] border-white/[0.08] rounded-xl hover:border-white/20">
                  <SelectValue placeholder="Select Subsystem" />
                </SelectTrigger>
                <SelectContent className="text-sm bg-[#0B0E17] border-white/[0.1]">
                  {subModules.map((sm) => (
                    <SelectItem key={sm.id} value={sm.id}>{sm.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-xs sm:text-sm font-semibold text-slate-300 uppercase tracking-wider mb-1.5 block">
                Building & Facility:
              </Label>
              <Select value={selectedBuilding || buildings[0]} onValueChange={setSelectedBuilding}>
                <SelectTrigger className="h-10 text-sm bg-white/[0.03] border-white/[0.08] rounded-xl hover:border-white/20">
                  <SelectValue placeholder="Select Building" />
                </SelectTrigger>
                <SelectContent className="text-sm bg-[#0B0E17] border-white/[0.1]">
                  {buildings.map((b) => (
                    <SelectItem key={b} value={b}>{b}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-xs sm:text-sm font-semibold text-slate-300 uppercase tracking-wider mb-1.5 block">
                Specific Location / Bay (Optional):
              </Label>
              <Input
                placeholder="e.g. Floor 2 Server Room / Bay 3"
                value={locationArea}
                onChange={(e) => setLocationArea(e.target.value)}
                className="h-10 text-sm bg-white/[0.03] border-white/[0.08] rounded-xl hover:border-white/20"
              />
            </div>
          </div>

          {/* Frequency Selector Tabs */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <Tabs value={frequency} onValueChange={(val) => setFrequency(val as any)} className="w-full sm:w-auto">
              <TabsList className="grid grid-cols-4 h-9 p-1 bg-white/[0.04] border border-white/[0.08] rounded-xl text-xs font-semibold">
                <TabsTrigger value="daily" className="py-1 rounded-lg">Daily</TabsTrigger>
                <TabsTrigger value="weekly" className="py-1 rounded-lg">Weekly</TabsTrigger>
                <TabsTrigger value="monthly" className="py-1 rounded-lg">Monthly</TabsTrigger>
                <TabsTrigger value="quarterly" className="py-1 rounded-lg">Quarterly</TabsTrigger>
              </TabsList>
            </Tabs>

            {/* Language Selector for Audio */}
            <div className="flex items-center gap-2.5">
              <Languages className="h-4 w-4 text-slate-400" />
              <Label htmlFor="lang-select" className="text-xs sm:text-sm text-slate-300 whitespace-nowrap">
                Voice Language:
              </Label>
              <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                <SelectTrigger id="lang-select" className="h-9 text-xs sm:text-sm w-[150px] bg-white/[0.03] border-white/[0.08] rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="text-sm bg-[#0B0E17] border-white/[0.1]">
                  {LOCAL_LANGUAGES.map((l) => (
                    <SelectItem key={l.value} value={l.value}>{l.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          {/* Items Header */}
          <div className="flex items-center justify-between pb-2 border-b border-border/60">
            <span className="text-sm sm:text-base font-bold text-white font-headline">
              Inspection Parameters ({activeItems.length} items)
            </span>
            <div className="flex items-center gap-2.5 text-xs sm:text-sm">
              <span className="text-emerald-400 font-bold font-mono px-2.5 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/30">
                {passedCount} Pass
              </span>
              {failedCount > 0 && (
                <span className="text-red-400 font-bold font-mono px-2.5 py-0.5 rounded-md bg-red-500/10 border border-red-500/30">
                  {failedCount} Defect
                </span>
              )}
            </div>
          </div>

          {/* Checklist Items Loop */}
          <div className="space-y-4">
            {activeItems.map((item, idx) => {
              const checked = isItemChecked(item.id);
              const audioObj = itemAudio[item.id];
              const photoObj = itemPhotos[item.id];
              const hints = getChecklistHints(item, activeJurisdiction);

              return (
                <div
                  key={item.id || idx}
                  className={`p-4 sm:p-5 rounded-2xl border transition-all space-y-4 ${
                    checked ? "bg-card/90 border-border/80 hover:border-primary/40 shadow-xs" : "bg-red-500/5 border-red-500/40 shadow-xs"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id={item.id}
                        checked={checked}
                        onCheckedChange={() => handleCheckboxToggle(item.id)}
                        className="mt-1 h-5 w-5 rounded-md border-border data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500"
                      />
                      <div className="space-y-1">
                        <Label
                          htmlFor={item.id}
                          className="text-sm sm:text-base font-semibold text-white cursor-pointer leading-snug block"
                        >
                          {item.label}
                        </Label>
                        <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed font-normal">
                          💡 <span className="text-slate-300 font-medium">Guidance:</span> {hints.guidance}
                        </p>
                        <span className={`text-[11px] font-mono font-medium block pt-0.5 ${checked ? "text-emerald-400" : "text-red-400"}`}>
                          {checked ? "✓ Verified Normal / Compliant" : "⚠ Defect / Non-Compliant Flagged"}
                        </span>
                      </div>
                    </div>

                    <Button
                      type="button"
                      variant={checked ? "outline" : "destructive"}
                      size="sm"
                      className={`h-8 px-3 text-xs font-bold rounded-lg shrink-0 ${
                        checked 
                          ? "border-emerald-500/40 text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20" 
                          : "bg-red-600 text-white font-bold"
                      }`}
                      onClick={() => handleCheckboxToggle(item.id)}
                    >
                      {checked ? "PASS" : "FAIL / DEFECT"}
                    </Button>
                  </div>

                  {/* Input fields row: Numeric/Text value & Notes */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pl-0 sm:pl-8">
                    <div>
                      <Label htmlFor={`val-${item.id}`} className="text-xs font-medium text-slate-300 mb-1 block">
                        Measured Value / Reading (Optional):
                      </Label>
                      <Input
                        id={`val-${item.id}`}
                        placeholder={hints.valuePlaceholder}
                        value={itemValues[item.id] || ""}
                        onChange={(e) => setItemValues((prev) => ({ ...prev, [item.id]: e.target.value }))}
                        className="h-10 text-sm bg-slate-900/60 border-border rounded-xl placeholder:text-slate-500"
                      />
                    </div>

                    <div>
                      <Label htmlFor={`note-${item.id}`} className="text-xs font-medium text-slate-300 mb-1 block">
                        Observation Notes:
                      </Label>
                      <div className="relative flex items-center">
                        <Input
                          id={`note-${item.id}`}
                          placeholder={hints.notesPlaceholder}
                          value={audioObj?.english || itemNotes[item.id] || ""}
                          onChange={(e) => setItemNotes((prev) => ({ ...prev, [item.id]: e.target.value }))}
                          className="h-10 text-sm bg-slate-900/60 border-border rounded-xl placeholder:text-slate-500 pr-10"
                        />
                        <Button
                          type="button"
                          size="icon"
                          variant={isDictating && dictatingItemId === item.id ? "destructive" : "ghost"}
                          className="absolute right-1 h-8 w-8 text-slate-400 hover:text-white"
                          title="Dictate note in selected local language"
                          onClick={() => {
                            setDictatingItemId(item.id);
                            toggleDictation();
                          }}
                        >
                          <Mic className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Multimedia attachments: Camera and Audio Recording */}
                  <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 pl-0 sm:pl-8 pt-3 border-t border-border/50 text-xs sm:text-sm">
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
                        className="flex items-center gap-2 cursor-pointer text-xs sm:text-sm text-primary hover:underline font-semibold"
                      >
                        <Camera className="h-4 w-4" />
                        <span>{photoObj ? "Change Photo Evidence" : "Upload Photo Evidence"}</span>
                      </Label>

                      {photoObj && (
                        <div className="flex items-center gap-2">
                          <img
                            src={photoObj}
                            alt="Preview"
                            className="h-10 w-10 object-cover rounded-lg border border-border"
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-red-400 hover:text-red-300 rounded-md"
                            onClick={() => setItemPhotos((p) => ({ ...p, [item.id]: null }))}
                          >
                            <Trash2 className="h-4 w-4" />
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
                        className="h-8 text-xs font-semibold gap-1.5 rounded-lg"
                        onClick={() => (isRecording === item.id ? stopRecording() : startRecording(item.id))}
                        disabled={isProcessingAudio === item.id || (isRecording !== null && isRecording !== item.id)}
                      >
                        {isRecording === item.id ? <Square className="h-3.5 w-3.5 animate-pulse" /> : <Mic className="h-3.5 w-3.5 text-blue-400" />}
                        {isRecording === item.id ? "Stop Recording" : "Voice Note"}
                      </Button>

                      {isProcessingAudio === item.id && (
                        <span className="text-xs text-slate-400 animate-pulse">Transcribing...</span>
                      )}

                      {audioObj && (
                        <div className="flex items-center gap-1.5 bg-slate-900/80 px-2 py-1 rounded-lg border border-border">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-primary hover:text-white"
                            onClick={() => new Audio(audioObj.url).play()}
                          >
                            <Play className="h-4 w-4 text-primary" />
                          </Button>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-red-400 hover:text-red-300"
                            onClick={() => setItemAudio((p) => ({ ...p, [item.id]: null }))}
                          >
                            <Trash2 className="h-4 w-4" />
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
          <div className="pt-4 border-t border-white/[0.08]">
            <SignaturePad
              label="Field Operator Signature & Verification"
              signerName={currentUser.name}
              signerRole={currentRole}
              onSave={setSignature}
            />
          </div>
        </div>

        <div className="p-5 sm:p-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/[0.02]">
          <div className="text-xs sm:text-sm text-slate-300">
            <span>Summary: </span>
            <strong className="text-emerald-400">{passedCount} Passed</strong>
            {failedCount > 0 && <strong className="text-red-400"> • {failedCount} Defect</strong>}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {onBackToList && (
              <Button variant="outline" size="sm" onClick={onBackToList} className="h-10 text-xs sm:text-sm px-4 rounded-xl bg-white/[0.04] border-white/[0.1] text-slate-200">
                Cancel
              </Button>
            )}
            <Button
              size="sm"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="w-full sm:w-auto h-10 text-xs sm:text-sm font-bold px-5 gap-2 shadow-md bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl"
            >
              <Send className="h-4 w-4" />
              {isSubmitting ? "Submitting..." : `Submit ${frequency.toUpperCase()} Checklist`}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
