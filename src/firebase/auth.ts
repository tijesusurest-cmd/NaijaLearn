'use client';
import { auth, firestore } from "./index";
import { createUserWithEmailAndPassword, sendEmailVerification, signInWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export const signupUser = async (email: string, password: string, displayName?: string) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);

    // Send email verification
    await sendEmailVerification(userCredential.user);

    // Store user metadata in Firestore
    await setDoc(doc(firestore, "users", userCredential.user.uid), {
      uid: userCredential.user.uid,
      email: userCredential.user.email,
      name: displayName || null,
      photoURL: userCredential.user.photoURL,
      selectedLanguage: 'yoruba', // default
      createdAt: new Date(),
    });
    
    // Setup gamification and progress
    const gamificationRef = doc(firestore, 'gamification', userCredential.user.uid);
    await setDoc(gamificationRef, {
        userId: userCredential.user.uid,
        points: 0,
        streaks: 0,
        badges: [],
    });

    const userProgressRef = doc(firestore, 'userProgress', userCredential.user.uid);
    await setDoc(userProgressRef, {
        userId: userCredential.user.uid,
        completedLessons: [],
        hearts: 5,
    });


    return { success: true, user: userCredential.user };
  } catch (error: any) {
    console.error("Signup Error:", error);
    return { success: false, error: error.message };
  }
};


export const loginUser = async (email: string, password: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);

    // Check email verification
    if (!userCredential.user.emailVerified) {
      return { success: false, error: "Please verify your email before logging in." };
    }

    return { success: true, user: userCredential.user };
  } catch (error: any)
{
    console.error("Login Error:", error);
    let errorMessage = "An unexpected error occurred. Please try again.";
    switch (error.code) {
        case 'auth/user-not-found':
        case 'auth/wrong-password':
        case 'auth/invalid-credential':
            errorMessage = 'Invalid email or password. Please try again.';
            break;
        case 'auth/too-many-requests':
            errorMessage = 'Access to this account has been temporarily disabled due to many failed login attempts. You can immediately restore it by resetting your password or you can try again later.';
            break;
        case 'auth/network-request-failed':
            errorMessage = 'Network error. Please check your internet connection.';
            break;
        case 'auth/requests-to-this-api-are-blocked':
            errorMessage = 'Authentication is temporarily blocked. Please ensure the Identity Toolkit API is enabled in your Google Cloud project.';
            break;
    }
    return { success: false, error: errorMessage };
  }
};
