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
import wav from 'wav';

const PronunciationFeedbackInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      'The audio data URI of the user speaking the phrase. Must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'
    ),
  phrase: z.string().describe('The phrase that the user is trying to pronounce.'),
  language: z.string().describe('The language of the phrase.'),
});
export type PronunciationFeedbackInput = z.infer<typeof PronunciationFeedbackInputSchema>;

const PronunciationFeedbackOutputSchema = z.object({
  accuracy: z
    .number()
    .describe(
      'The accuracy score of the pronunciation, ranging from 0 to 1, where 1 is perfect accuracy.'
    ),
  feedback: z.string().describe('Detailed feedback on the pronunciation, highlighting areas for improvement.'),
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
  prompt: `You are an AI language tutor specializing in pronunciation assessment. A language learner will provide you with an audio recording of themselves speaking a specific phrase in {{{language}}}. Your task is to provide detailed feedback on their pronunciation.

  Specifically, you should:
  1.  Assess the accuracy of the learner's pronunciation of each word in the phrase "{{{phrase}}}" based on the audio data.
  2.  Assign an overall accuracy score (0-1) to the pronunciation.
  3.  Provide specific, actionable feedback, highlighting any mispronounced sounds or words and suggesting how the learner can improve.

  Audio Data: {{media url=audioDataUri}}

  Ensure your feedback is clear, concise, and encouraging.
  Return a JSON object that conforms to PronunciationFeedbackOutputSchema.

  Example feedback:
  {
    "accuracy": 0.75,
    "feedback": "Your pronunciation of \"{{phrase}}\" is generally good. However, you should focus on improving the \"r\" sound and also speak at a slightly lower volume to improve clarity."
  }`,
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
