'use server';

/**
 * @fileOverview A compliance analysis tool that leverages GenAI to generate insights and recommendations from inspection data.
 *
 * - complianceAnalysis - A function that handles the compliance analysis process.
 * - ComplianceAnalysisInput - The input type for the complianceAnalysis function.
 * - ComplianceAnalysisOutput - The return type for the complianceAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ComplianceAnalysisInputSchema = z.object({
  inspectionData: z
    .string()
    .describe(
      'The inspection data to analyze, provided as a JSON string.  Include all relevant data points from recent inspections, such as asset type, inspection results, dates, and locations.'
    ),
});
export type ComplianceAnalysisInput = z.infer<typeof ComplianceAnalysisInputSchema>;

const ComplianceAnalysisOutputSchema = z.object({
  insights: z.string().describe('Key insights derived from the inspection data.'),
  recommendations: z.string().describe('Actionable recommendations to improve compliance.'),
  complianceScoreImpact: z
    .string()
    .describe('Predicted impact of the recommendations on the overall compliance score.'),
});
export type ComplianceAnalysisOutput = z.infer<typeof ComplianceAnalysisOutputSchema>;

export async function complianceAnalysis(input: ComplianceAnalysisInput): Promise<ComplianceAnalysisOutput> {
  return complianceAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'complianceAnalysisPrompt',
  input: {schema: ComplianceAnalysisInputSchema},
  output: {schema: ComplianceAnalysisOutputSchema},
  prompt: `You are an AI-powered compliance analysis tool designed to analyze facility inspection data and provide actionable recommendations.

  Analyze the provided inspection data and generate key insights, actionable recommendations, and the predicted impact on the overall compliance score.

  Inspection Data: {{{inspectionData}}}

  Format your output as follows:
  Insights: [Key insights derived from the inspection data]
  Recommendations: [Actionable recommendations to improve compliance]
  Compliance Score Impact: [Predicted impact of the recommendations on the overall compliance score]`,
});

const complianceAnalysisFlow = ai.defineFlow(
  {
    name: 'complianceAnalysisFlow',
    inputSchema: ComplianceAnalysisInputSchema,
    outputSchema: ComplianceAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
