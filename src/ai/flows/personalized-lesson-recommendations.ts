'use server';
/**
 * @fileOverview An AI agent that provides personalized lesson recommendations based on user learning history and performance.
 *
 * - getPersonalizedLessonRecommendations - A function that returns personalized lesson recommendations for a user.
 * - PersonalizedLessonRecommendationsInput - The input type for the getPersonalizedLessonRecommendations function.
 * - PersonalizedLessonRecommendationsOutput - The return type for the getPersonalizedLessonRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedLessonRecommendationsInputSchema = z.object({
  userId: z.string().describe('The ID of the user for whom to generate lesson recommendations.'),
  learningHistory: z.string().describe('The user\'s learning history, including completed lessons and quiz scores.'),
  performanceData: z.string().describe('The user\'s performance data, including accuracy and completion time for each lesson.'),
  selectedLanguage: z.string().describe('The language the user is learning (e.g., Yoruba, Igbo, Hausa).'),
});
export type PersonalizedLessonRecommendationsInput = z.infer<typeof PersonalizedLessonRecommendationsInputSchema>;

const PersonalizedLessonRecommendationsOutputSchema = z.object({
  recommendedLessons: z.array(
    z.object({
      lessonId: z.string().describe('The ID of the recommended lesson.'),
      title: z.string().describe('The title of the recommended lesson.'),
      reason: z.string().describe('The reason why this lesson is recommended for the user.'),
    })
  ).describe('A list of recommended lessons for the user, along with reasons for each recommendation.'),
});
export type PersonalizedLessonRecommendationsOutput = z.infer<typeof PersonalizedLessonRecommendationsOutputSchema>;

export async function getPersonalizedLessonRecommendations(input: PersonalizedLessonRecommendationsInput): Promise<PersonalizedLessonRecommendationsOutput> {
  return personalizedLessonRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedLessonRecommendationsPrompt',
  input: {schema: PersonalizedLessonRecommendationsInputSchema},
  output: {schema: PersonalizedLessonRecommendationsOutputSchema},
  prompt: `You are an AI learning assistant that provides personalized lesson recommendations to language learners.

  Based on the user's learning history, performance data, and selected language, recommend the next 3 lessons that would be most beneficial for them to improve their language skills.

  Consider the following factors when making recommendations:
  - Lessons the user has not yet completed.
  - Lessons that cover topics where the user has struggled in the past.
  - Lessons that build upon the user's existing knowledge and skills.
  - Lessons that align with the user's selected language.

  User ID: {{{userId}}}
  Learning History: {{{learningHistory}}}
  Performance Data: {{{performanceData}}}
  Selected Language: {{{selectedLanguage}}}

  Format your output as a JSON object with a 'recommendedLessons' array. Each object in the array should include the 'lessonId', 'title', and 'reason' for the recommendation.
  `,config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const personalizedLessonRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedLessonRecommendationsFlow',
    inputSchema: PersonalizedLessonRecommendationsInputSchema,
    outputSchema: PersonalizedLessonRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
