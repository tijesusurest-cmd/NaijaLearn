'use server';

import { getPersonalizedLessonRecommendations } from "@/ai/flows/personalized-lesson-recommendations";
import { getPronunciationFeedback } from "@/ai/flows/pronunciation-feedback";
import { lessons } from "./data";
import type { Lesson } from "./types";
import { getFirestore, doc, getDoc } from 'firebase/firestore/lite';
import { initializeFirebase } from "@/firebase/server-actions";

// Initialize server-side Firebase
const { firestore } = initializeFirebase();

export async function fetchRecommendedLessons(userId: string) {
  try {
    const userProgressRef = doc(firestore, 'userProgress', userId);
    const userProgressSnap = await getDoc(userProgressRef);
    const userProgress = userProgressSnap.exists() ? userProgressSnap.data() : { completedLessons: [] };

    const userRef = doc(firestore, 'users', userId);
    const userSnap = await getDoc(userRef);
    const user = userSnap.exists() ? userSnap.data() : { selectedLanguage: 'yoruba' };

    const recommendations = await getPersonalizedLessonRecommendations({
      userId: userId,
      learningHistory: `Completed lessons: ${userProgress.completedLessons?.join(', ') || 'None'}`,
      performanceData: "Accuracy: 85% on average", // This is still mock data
      selectedLanguage: user.selectedLanguage || 'yoruba'
    });

    const recommendedLessons = recommendations.recommendedLessons.map(rec => {
        const lesson = lessons.find(l => l.id === rec.lessonId);
        return {
            ...rec,
            lesson: lesson as Lesson | undefined
        }
    }).filter((item): item is { lesson: Lesson; lessonId: string; title: string; reason: string; } => !!item.lesson);

    if (recommendedLessons.length === 0) {
      // Fallback if AI returns empty or invalid lessons
      const fallbackLesson = lessons.find(l => l.id === 'yor-2');
      if(fallbackLesson) {
        return [{ lessonId: 'yor-2', title: 'At the Market', reason: 'Expand your vocabulary.', lesson: fallbackLesson }]
      }
    }
    
    return recommendedLessons;

  } catch (error) {
    console.error("Error fetching recommendations:", error);
    // Return some default lessons on error
    const fallbackLesson = lessons.find(l => l.id === 'yor-2');
    if(fallbackLesson){
        return [
            { lessonId: 'yor-2', title: 'At the Market', reason: 'Expand your vocabulary.', lesson: fallbackLesson }
        ];
    }
    return [];
  }
}

export async function evaluateSpeech(audioDataUri: string, phrase: string, language: string) {
    // In a real app, you would also have a speech-to-text service to get the transcript.
    // We will use a placeholder for now.
    const userTranscript = "User's transcribed speech";

    try {
        const feedback = await getPronunciationFeedback({
            audioDataUri,
            phrase,
            language,
            userTranscript: userTranscript
        });
        return feedback;
    } catch (error) {
        console.error("Error getting pronunciation feedback:", error);
        // Return mock feedback on error, but with a more realistic score for demo
        return {
            score: Math.floor(Math.random() * (95 - 60 + 1)) + 60, // Random score between 60 and 95
            feedback: "Could not connect to the evaluation service. This is mock feedback. Your pronunciation seems okay, but keep practicing the vowel sounds.",
            suggestion: "Try to articulate the words more clearly next time."
        };
    }
}
