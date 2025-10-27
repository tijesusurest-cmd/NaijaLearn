"use server";

import { getPersonalizedLessonRecommendations } from "@/ai/flows/personalized-lesson-recommendations";
import { getPronunciationFeedback } from "@/ai/flows/pronunciation-feedback";
import { user, lessons } from "./data";
import type { Lesson } from "./types";

export async function fetchRecommendedLessons(userId: string) {
  try {
    const recommendations = await getPersonalizedLessonRecommendations({
      userId: userId,
      learningHistory: `Completed lessons: ${user.progress.lessonsCompleted.join(', ')}`,
      performanceData: "Accuracy: 85% on average",
      selectedLanguage: user.profile.selectedLanguage
    });

    const recommendedLessons = recommendations.recommendedLessons.map(rec => {
        const lesson = lessons.find(l => l.id === rec.lessonId);
        return {
            ...rec,
            lesson: lesson as Lesson
        }
    }).filter(item => item.lesson);

    return recommendedLessons;

  } catch (error) {
    console.error("Error fetching recommendations:", error);
    // Return some default lessons on error
    return [
        { lessonId: 'yor-2', title: 'At the Market', reason: 'Expand your vocabulary.', lesson: lessons.find(l => l.id === 'yor-2') as Lesson }
    ];
  }
}

export async function evaluateSpeech(phrase: string, language: string) {
    // In a real app, you would get the audioDataUri from a recording.
    // We will use a placeholder for now.
    const audioDataUri = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAAABkYXRhIAAAAAAAAAA=";

    try {
        const feedback = await getPronunciationFeedback({
            audioDataUri,
            phrase,
            language,
        });
        return feedback;
    } catch (error) {
        console.error("Error getting pronunciation feedback:", error);
        // Return mock feedback on error
        return {
            accuracy: Math.random() * 0.4 + 0.5, // 50% to 90%
            feedback: "Could not connect to the evaluation service. This is mock feedback. Your pronunciation seems okay, but keep practicing the vowel sounds."
        };
    }
}
