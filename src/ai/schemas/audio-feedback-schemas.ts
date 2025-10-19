
import { z } from 'zod';

export const AudioFeedbackInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "A Base64-encoded audio data URI. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  languageCode: z
    .string()
    .describe("The IETF BCP-47 language code of the audio (e.g., 'en-US', 'hi-IN')."),
});
export type AudioFeedbackInput = z.infer<typeof AudioFeedbackInputSchema>;

export const AudioFeedbackOutputSchema = z.object({
  native: z.string().describe('The transcription of the audio in its native language.'),
  english: z.string().describe('The English translation of the transcription.'),
});
export type AudioFeedbackOutput = z.infer<typeof AudioFeedbackOutputSchema>;
