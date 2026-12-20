"use client";

import { Languages, Mic, MicOff } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LOCAL_LANGUAGES, getLanguageLabel } from "@/lib/languages";
import { useSpeechRecognition } from "@/hooks/use-speech-recognition";
import { cn } from "@/lib/utils";

interface LocalLanguageTextareaProps {
  value: string;
  onChange: (value: string) => void;
  language: string;
  onLanguageChange: (language: string) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

/**
 * Textarea with local-language voice-to-text dictation extracted from FireSafe Inspect.
 */
export function LocalLanguageTextarea({
  value,
  onChange,
  language,
  onLanguageChange,
  placeholder,
  className,
  disabled,
}: LocalLanguageTextareaProps) {
  const { isRecording, toggleRecording } = useSpeechRecognition({
    language,
    onTranscript: (transcript) => {
      onChange((value ? `${value} ${transcript}` : transcript).trim());
    },
  });

  return (
    <div className="space-y-1.5">
      <div className="relative">
        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          className={cn("pr-28", className)}
        />
        <div className="absolute bottom-2 right-2 flex items-center gap-1.5">
          <Select value={language} onValueChange={onLanguageChange} disabled={disabled}>
            <SelectTrigger
              className="w-auto h-7 px-2 text-[11px] gap-1 bg-background/90 border-border"
              title="Select local language for voice dictation"
            >
              <Languages className="h-3.5 w-3.5 text-primary shrink-0" />
              <span className="hidden sm:inline">{getLanguageLabel(language)}</span>
            </SelectTrigger>
            <SelectContent align="end">
              {LOCAL_LANGUAGES.map((lang) => (
                <SelectItem key={lang.value} value={lang.value} className="text-xs">
                  {lang.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            type="button"
            size="icon"
            variant={isRecording ? "destructive" : "outline"}
            className="h-7 w-7 bg-background/90"
            onClick={toggleRecording}
            disabled={disabled}
            title={isRecording ? "Stop recording" : `Dictate notes in ${getLanguageLabel(language)}`}
          >
            {isRecording ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
            <span className="sr-only">{isRecording ? "Stop recording" : "Start recording"}</span>
          </Button>
        </div>
      </div>
      {isRecording && (
        <p className="text-[11px] text-primary animate-pulse">
          Recording in {getLanguageLabel(language)}... Speak into your microphone.
        </p>
      )}
    </div>
  );
}
