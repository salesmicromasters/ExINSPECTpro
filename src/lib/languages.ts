export interface LocalLanguageOption {
  value: string;
  label: string;
  shortLabel: string;
}

/**
 * Local languages supported for technician voice-to-text and audio feedback,
 * extracted from FireSafe Inspect and aligned with ExInspectPro's regional checklists.
 */
export const LOCAL_LANGUAGES: LocalLanguageOption[] = [
  { value: "en-IN", label: "English (India)", shortLabel: "English" },
  { value: "en-US", label: "English (US)", shortLabel: "English (US)" },
  { value: "hi-IN", label: "Hindi (हिंदी)", shortLabel: "Hindi" },
  { value: "te-IN", label: "Telugu (తెలుగు)", shortLabel: "Telugu" },
  { value: "ta-IN", label: "Tamil (தமிழ்)", shortLabel: "Tamil" },
  { value: "kn-IN", label: "Kannada (ಕನ್ನಡ)", shortLabel: "Kannada" },
  { value: "ml-IN", label: "Malayalam (മലയാളം)", shortLabel: "Malayalam" },
  { value: "bn-IN", label: "Bengali (বাংলা)", shortLabel: "Bengali" },
  { value: "mr-IN", label: "Marathi (मराठी)", shortLabel: "Marathi" },
  { value: "ar-SA", label: "Arabic (العربية)", shortLabel: "Arabic" },
];

export function getLanguageLabel(code?: string): string {
  if (!code) return "English";
  return LOCAL_LANGUAGES.find((l) => l.value === code)?.shortLabel || code;
}
