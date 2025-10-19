"use server";

import { complianceAnalysis, type ComplianceAnalysisInput } from "@/ai/flows/compliance-analysis-tool";

export async function getComplianceAnalysis(input: ComplianceAnalysisInput) {
  try {
    const result = await complianceAnalysis(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to get compliance analysis." };
  }
}
