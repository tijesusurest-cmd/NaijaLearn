
'use server';

import { getPersonalizedLessonRecommendations } from "@/ai/flows/personalized-lesson-recommendations";
import { getPronunciationFeedback, type PronunciationFeedbackOutput } from "@/ai/flows/pronunciation-feedback";
import { lessons } from "./data";
import type { Lesson } from "./types";
import { getFirestore, doc, getDoc, setDoc, serverTimestamp, collection, addDoc, Firestore } from 'firebase/firestore/lite';
import { initializeFirebase } from "@/firebase/server-actions";
import { getAuth } from "firebase/auth";
import { textToSpeech } from "@/ai/flows/text-to-speech";
import { speechToText } from "@/ai/flows/speech-to-text";

// Initialize server-side Firebase
let firestore: Firestore;
const firebasePromise = initializeFirebase().then(app => {
    firestore = app.firestore;
});


export async function fetchRecommendedLessons(userId: string) {
  await firebasePromise; // Ensure Firebase is initialized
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

export async function evaluateAndSaveSpeech(
    userId: string,
    audioDataUri: string,
    phrase: string,
    language: string
): Promise<PronunciationFeedbackOutput> {
    await firebasePromise; // Ensure Firebase is initialized
    try {
        const { transcript } = await speechToText({ audioDataUri });

        const feedback = await getPronunciationFeedback({
            audioDataUri,
            phrase,
            language,
            userTranscript: transcript
        });

        // Save the score to Firestore
        const scoreRef = collection(firestore, `userProgress/${userId}/pronunciationScores`);
        await addDoc(scoreRef, {
            userId,
            word: phrase,
            accuracy: feedback.score,
            feedback: feedback.feedback,
            attempts: 1, // In a real app, you'd increment this
            timestamp: serverTimestamp()
        });
        
        // TODO: Add logic to award XP and update badges if score is high

        return feedback;
    } catch (error) {
        console.error("Error in evaluateAndSaveSpeech:", error);
        // Return mock feedback on error to ensure UI doesn't break
        return {
            score: Math.floor(Math.random() * (95 - 60 + 1)) + 60,
            feedback: "Could not connect to the evaluation service. This is mock feedback.",
            suggestion: "Try to articulate the words more clearly next time."
        };
    }
}

export async function getAudioForText(text: string, language: string, usePracticeVoice: boolean = false): Promise<string> {
    await firebasePromise; // Ensure Firebase is initialized
    try {
        const result = await textToSpeech({ text, language, usePracticeVoice });
        return result.media;
    } catch (error) {
        console.error("Error generating audio:", error);
        throw new Error("Failed to generate audio.");
    }
}
