"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useToast } from "@/hooks/use-toast";

interface UseSpeechRecognitionOptions {
  language: string;
  onTranscript: (transcript: string) => void;
}

/**
 * Reusable browser SpeechRecognition hook extracted from FireSafe Inspect
 * so technicians can dictate inspection/checklist notes in their local language.
 */
export function useSpeechRecognition({ language, onTranscript }: UseSpeechRecognitionOptions) {
  const [isRecording, setIsRecording] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const recognitionRef = useRef<any>(null);
  const onTranscriptRef = useRef(onTranscript);
  const { toast } = useToast();

  onTranscriptRef.current = onTranscript;

  useEffect(() => {
    const SpeechRecognition =
      typeof window !== "undefined"
        ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
        : null;

    if (!SpeechRecognition) {
      setIsSupported(false);
      return;
    }

    setIsSupported(true);
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = language;

    recognition.onresult = (event: any) => {
      const transcript = event.results?.[event.results.length - 1]?.[0]?.transcript?.trim();
      if (transcript) {
        onTranscriptRef.current(transcript);
      }
      setIsRecording(false);
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognition.onerror = (event: any) => {
      if (event.error === "aborted") {
        setIsRecording(false);
        return;
      }
      if (event.error === "no-speech") {
        toast({
          title: "No Speech Detected",
          description: "Please try speaking again.",
        });
        setIsRecording(false);
        return;
      }
      console.error("Speech recognition error:", event.error);
      toast({
        variant: "destructive",
        title: "Speech Recognition Error",
        description: String(event.error || "Unable to recognize speech."),
      });
      setIsRecording(false);
    };

    recognitionRef.current = recognition;

    return () => {
      try {
        recognition.abort();
      } catch {
        // Ignore cleanup abort errors
      }
    };
  }, [language, toast]);

  const toggleRecording = useCallback(() => {
    if (!isSupported || !recognitionRef.current) {
      toast({
        variant: "destructive",
        title: "Unsupported Browser",
        description: "Your browser does not support voice-to-text in local languages.",
      });
      return;
    }

    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    } else {
      try {
        recognitionRef.current.lang = language;
        recognitionRef.current.start();
        setIsRecording(true);
      } catch (err) {
        console.error("Error starting speech recognition:", err);
        toast({
          variant: "destructive",
          title: "Could not start recording",
          description: "Please check microphone permissions and try again.",
        });
        setIsRecording(false);
      }
    }
  }, [isRecording, isSupported, language, toast]);

  return {
    isRecording,
    isSupported,
    toggleRecording,
  };
}
