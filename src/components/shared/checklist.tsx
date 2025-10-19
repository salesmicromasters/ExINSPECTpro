"use client";

import { useState, type ChangeEvent, useRef, useEffect } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Camera, Mic, Trash2, Play, Square, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getAudioFeedback } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import type { ChecklistItem } from "@/lib/types";

interface ChecklistProps {
  items: ChecklistItem[];
}

const supportedLanguages = [
  { code: "en-US", name: "English (US)" },
  { code: "hi-IN", name: "Hindi" },
  { code: "te-IN", name: "Telugu" },
  { code: "ta-IN", name: "Tamil" },
  { code: "ar-SA", name: "Arabic" },
];

export function Checklist({ items }: ChecklistProps) {
  const { toast } = useToast();
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [photos, setPhotos] = useState<Record<string, string | null>>({});
  const [audio, setAudio] = useState<Record<string, { url: string; native: string; english: string } | null>>({});
  const [isRecording, setIsRecording] = useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState(supportedLanguages[0].code);
  const [isProcessing, setIsProcessing] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const handleNoteChange = (id: string, value: string) => {
    setNotes((prev) => ({ ...prev, [id]: value }));
  };

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>, id: string) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotos((prev) => ({ ...prev, [id]: reader.result as string }));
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
        setIsProcessing(id);
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = async () => {
          const base64Audio = reader.result as string;
          const result = await getAudioFeedback({
            audioDataUri: base64Audio,
            languageCode: selectedLanguage,
          });

          if (result.success && result.data) {
             setAudio((prev) => ({ ...prev, [id]: { url: URL.createObjectURL(audioBlob), ...result.data! } }));
          } else {
            toast({
              variant: "destructive",
              title: "Transcription Failed",
              description: result.error,
            });
          }
          setIsProcessing(null);
        };
         // Stop all tracks to turn off the microphone indicator
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current.start();
      setIsRecording(id);
    } catch (error) {
      console.error("Error accessing microphone:", error);
      toast({
        variant: "destructive",
        title: "Microphone Access Denied",
        description: "Please enable microphone permissions in your browser settings.",
      });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(null);
    }
  };
  
  const deleteAudio = (id: string) => {
    setAudio((prev) => ({ ...prev, [id]: null }));
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4 p-2 rounded-md border bg-muted/50">
        <Languages className="h-5 w-5 text-muted-foreground" />
        <Label htmlFor="language-select" className="text-sm font-medium">Feedback Language:</Label>
        <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
            <SelectTrigger id="language-select" className="w-[180px] bg-background">
                <SelectValue placeholder="Select language" />
            </SelectTrigger>
            <SelectContent>
                {supportedLanguages.map(lang => (
                    <SelectItem key={lang.code} value={lang.code}>{lang.name}</SelectItem>
                ))}
            </SelectContent>
        </Select>
      </div>
      {items.map((item) => (
        <div
          key={item.id}
          className="rounded-lg border p-4 space-y-4 hover:bg-secondary/50"
        >
          <div className="flex items-start space-x-3">
            <Checkbox id={item.id} className="mt-1" />
            <Label htmlFor={item.id} className="flex-1 text-sm font-medium">
              {item.label}
            </Label>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-7">
            <div>
              <Label htmlFor={`notes-${item.id}`} className="text-xs text-muted-foreground">Notes</Label>
              <Input
                id={`notes-${item.id}`}
                placeholder="Add optional notes..."
                value={audio[item.id]?.native || notes[item.id] || ""}
                onChange={(e) => handleNoteChange(item.id, e.target.value)}
                className="h-8"
              />
            </div>
             <div className="flex items-end gap-4">
               <Input
                id={`photo-${item.id}`}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handlePhotoUpload(e, item.id)}
              />
              <Label
                htmlFor={`photo-${item.id}`}
                className="flex items-center gap-2 cursor-pointer text-sm text-primary hover:underline"
              >
                <Camera className="h-4 w-4" />
                <span>{photos[item.id] ? "Change Photo" : "Upload Photo"}</span>
              </Label>
              {photos[item.id] && (
                 <img src={photos[item.id] as string} alt="Upload preview" className="h-12 w-12 object-cover rounded-md border" />
              )}
            </div>
          </div>
          <div className="pl-7 space-y-2">
            {audio[item.id] && (
                <div className="p-2 rounded-md bg-muted/50 border">
                    <Label className="text-xs text-muted-foreground">Translated (English)</Label>
                    <p className="text-sm">{audio[item.id]?.english}</p>
                </div>
            )}
            <div className="flex items-center gap-2">
                 <Button 
                    variant={isRecording === item.id ? "destructive" : "outline"}
                    size="sm" 
                    onClick={() => (isRecording === item.id ? stopRecording() : startRecording(item.id))}
                    disabled={isProcessing === item.id || (isRecording !== null && isRecording !== item.id)}
                  >
                    {isRecording === item.id ? <Square className="mr-2 h-4 w-4" /> : <Mic className="mr-2 h-4 w-4" />}
                    {isRecording === item.id ? "Stop" : "Record Audio"}
                  </Button>
                  {isProcessing === item.id && <p className="text-sm text-muted-foreground animate-pulse">Processing...</p>}
                  {audio[item.id] && (
                    <>
                      <Button variant="ghost" size="icon" onClick={() => new Audio(audio[item.id]!.url).play()}>
                          <Play className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => deleteAudio(item.id)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </>
                  )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
