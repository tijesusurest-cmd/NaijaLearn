'use server';

/**
 * @fileOverview An AI agent that provides pronunciation feedback to language learners.
 *
 * - getPronunciationFeedback - A function that takes audio and text as input and returns feedback on the pronunciation accuracy.
 * - PronunciationFeedbackInput - The input type for the getPronunciationFeedback function.
 * - PronunciationFeedbackOutput - The return type for the getPronunciationFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PronunciationFeedbackInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "The audio data URI of the user speaking the phrase. Must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  phrase: z.string().describe('The phrase that the user is trying to pronounce.'),
  language: z.string().describe('The language of the phrase.'),
  userTranscript: z.string().describe("The user's transcribed speech from the audio."),
});
export type PronunciationFeedbackInput = z.infer<typeof PronunciationFeedbackInputSchema>;

const PronunciationFeedbackOutputSchema = z.object({
    score: z.number().describe("A score from 0-100 representing the pronunciation accuracy."),
    feedback: z.string().describe("A detailed explanation of what was wrong with the pronunciation."),
    suggestion: z.string().describe("Actionable advice for how the user can improve their pronunciation."),
});
export type PronunciationFeedbackOutput = z.infer<typeof PronunciationFeedbackOutputSchema>;

export async function getPronunciationFeedback(
  input: PronunciationFeedbackInput
): Promise<PronunciationFeedbackOutput> {
  return pronunciationFeedbackFlow(input);
}

const pronunciationFeedbackPrompt = ai.definePrompt({
  name: 'pronunciationFeedbackPrompt',
  input: {schema: PronunciationFeedbackInputSchema},
  output: {schema: PronunciationFeedbackOutputSchema},
  prompt: `
You are a strict pronunciation evaluator for a Nigerian language learning app called NaijaLang.

Your task:
- Compare how the user pronounced the target phrase versus the correct pronunciation.
- Focus on **phonetic accuracy**, **syllable clarity**, **tone**, and **stress**.
- Be strict: if pronunciation differs noticeably, the score must drop below 60.
- Don’t reward near misses with high scores.

Return ONLY a JSON object (no explanations, no markdown) using this structure:

{
  "score": number (0–100),
  "feedback": "string explaining what was wrong",
  "suggestion": "string giving improvement advice"
}

Scoring Rules:
- 90–100 → Excellent (native-like pronunciation)
- 70–89 → Good (minor phonetic errors)
- 50–69 → Fair (several mispronounced syllables)
- Below 50 → Poor (major or tonal mistakes)

Now evaluate this pronunciation:

Target phrase: "{{phrase}}"
User said: "{{userTranscript}}"
Audio Data: {{media url=audioDataUri}}
`,
});

const pronunciationFeedbackFlow = ai.defineFlow(
  {
    name: 'pronunciationFeedbackFlow',
    inputSchema: PronunciationFeedbackInputSchema,
    outputSchema: PronunciationFeedbackOutputSchema,
  },
  async input => {
    const {output} = await pronunciationFeedbackPrompt(input);
    return output!;
  }
);
