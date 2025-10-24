"use server";

import { complianceAnalysis, type ComplianceAnalysisInput } from "@/ai/flows/compliance-analysis-tool";
import { audioFeedback } from "@/ai/flows/audio-feedback-flow";
import type { AudioFeedbackInput } from "@/ai/schemas/audio-feedback-schemas";
import { addDocumentNonBlocking } from "@/firebase";
import { collection, getFirestore } from "firebase/firestore";
import { initializeFirebase } from "@/firebase/index";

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

async function getDb() {
  const { firestore } = initializeFirebase();
  return firestore;
}

export async function addAsset(asset: any) {
  const db = await getDb();
  const assetsCollection = collection(db, "assets");
  await addDocumentNonBlocking(assetsCollection, asset);
}

export async function addOnboardData(collectionName: string, data: any) {
  const db = await getDb();
  const ref = collection(db, collectionName);
  await addDocumentNonBlocking(ref, data);
}
