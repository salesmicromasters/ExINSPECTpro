'use server';

/**
 * @fileOverview An AI flow for transcribing and translating audio feedback.
 *
 * - audioFeedback - A function that handles the transcription and translation.
 */

import { ai } from '@/ai/genkit';
import {
  AudioFeedbackInputSchema,
  AudioFeedbackOutputSchema,
  type AudioFeedbackInput,
  type AudioFeedbackOutput,
} from '@/ai/schemas/audio-feedback-schemas';

const audioFeedbackPrompt = ai.definePrompt({
  name: 'audioFeedbackPrompt',
  input: { schema: AudioFeedbackInputSchema },
  output: { schema: AudioFeedbackOutputSchema },
  prompt: `You are an expert transcriber and translator.
    
    1. Transcribe the following audio, provided in the language '{{languageCode}}'.
    2. Translate the transcription into English.
    
    Audio to process: {{media url=audioDataUri}}`,

  config: {
    model: 'googleai/gemini-2.5-pro',
  },
});

export async function audioFeedback(input: AudioFeedbackInput): Promise<AudioFeedbackOutput> {
  const { output } = await audioFeedbackPrompt(input);
  return output!;
}

const audioFeedbackFlow = ai.defineFlow(
  {
    name: 'audioFeedbackFlow',
    inputSchema: AudioFeedbackInputSchema,
    outputSchema: AudioFeedbackOutputSchema,
  },
  async (input) => {
    return audioFeedback(input);
  }
);
