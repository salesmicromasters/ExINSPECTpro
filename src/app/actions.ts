"use server";

import { complianceAnalysis, type ComplianceAnalysisInput } from "@/ai/flows/compliance-analysis-tool";
import { audioFeedback } from "@/ai/flows/audio-feedback-flow";
import type { AudioFeedbackInput } from "@/ai/schemas/audio-feedback-schemas";

export async function getComplianceAnalysis(input: ComplianceAnalysisInput) {
  try {
    const result = await complianceAnalysis(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to get compliance analysis." };
  }
}

export async function getAudioFeedback(input: AudioFeedbackInput) {
    try {
        const result = await audioFeedback(input);
        return { success: true, data: result };
    } catch (error) {
        console.error("Audio feedback error:", error);
        return { success: false, error: "Failed to process audio feedback." };
    }
}
