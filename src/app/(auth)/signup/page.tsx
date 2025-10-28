'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useAuth, useUser, useFirestore } from '@/firebase';
import { 
  getAuth,
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithPopup,
  GoogleAuthProvider,
  User,
} from 'firebase/auth';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { placeholderImages } from '@/lib/placeholder-images.json';
import { GoogleIcon } from '@/components/icons/google';

const formSchema = z.object({
  name: z.string().min(2, {
    message: 'Name must be at least 2 characters.',
  }),
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
  password: z.string().min(6, {
    message: 'Password must be at least 6 characters.',
  }),
});

// Function to set up a new user profile in Firestore
const setupNewUser = async (firestore: any, user: User) => {
    if (!user) return;

    const userRef = doc(firestore, 'users', user.uid);
    const userSnap = await getDoc(userRef);

    // Only create documents if the user is new
    if (!userSnap.exists()) {
        const userProgressRef = doc(firestore, 'userProgress', user.uid);
        const gamificationRef = doc(firestore, 'gamification', user.uid);

        const userData = {
            name: user.displayName,
            email: user.email,
            photoURL: user.photoURL || placeholderImages.find(p => p.id === 'user-avatar-1')?.imageUrl,
            selectedLanguage: null,
            level: null,
            preferences: {
              motivation: [],
              dailyGoal: ''
            }
        };
        await setDoc(userRef, userData, { merge: true });

        const userProgressData = {
            userId: user.uid,
            completedLessons: [],
            hearts: 5,
            learningPath: [],
        };
        await setDoc(userProgressRef, userProgressData, { merge: true });
        
        const gamificationData = {
            userId: user.uid,
            points: 0,
            streaks: 0,
            badges: [],
        };
        await setDoc(gamificationRef, gamificationData, { merge: true });
    }
};

export default function SignupPage() {
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  });

  useEffect(() => {
    if (!isUserLoading && user) {
      // Check if user has completed onboarding before redirecting
      const checkOnboarding = async () => {
        if (firestore && user) {
          const userRef = doc(firestore, 'users', user.uid);
          const userSnap = await getDoc(userRef);
          if (userSnap.exists() && userSnap.data().selectedLanguage) {
            router.push('/dashboard');
          } else {
            router.push('/onboarding');
          }
        }
      };
      checkOnboarding();
    }
  }, [user, isUserLoading, router, firestore]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    if (!auth) {
        toast({ variant: 'destructive', title: 'Authentication service not available.'});
        setIsLoading(false);
        return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, values.email, values.password);
      const newUser = userCredential.user;

      await updateProfile(newUser, { 
          displayName: values.name,
          photoURL: placeholderImages.find(p => p.id === 'user-avatar-1')?.imageUrl
      });

      // Manually call setupNewUser because onAuthStateChanged might not be fast enough
      await setupNewUser(firestore, newUser);

      // No need to setIsLoading(false) here, the useEffect will handle the redirect.

    } catch (error: any) {
      setIsLoading(false);
      toast({
        variant: 'destructive',
        title: 'Sign Up Failed',
        description: error.code === 'auth/email-already-in-use' 
            ? 'This email is already in use. Please log in.' 
            : (error.message || 'An unexpected error occurred. Please try again.'),
      });
    }
  }

  const handleGoogleSignIn = async () => {
    if (!auth || !firestore) {
        toast({ variant: 'destructive', title: 'Service not available.'});
        return;
    }
    setIsLoading(true);
    const provider = new GoogleAuthProvider();
    try {
        const result = await signInWithPopup(auth, provider);
        // This will trigger the onAuthStateChanged in useUser and the useEffect above
        // which will then call setupNewUser if needed and redirect.
        await setupNewUser(firestore, result.user);
    } catch (error: any) {
        setIsLoading(false);
        toast({
            variant: "destructive",
            title: "Google Sign-In Failed",
            description: error.message || "Could not sign in with Google."
        });
    }
  };

  if (isUserLoading || user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">Sign Up</CardTitle>
        <CardDescription>
          Create an account to start your language learning journey.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Ada Lovelace" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="m@example.com"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              Create Account
            </Button>
          </form>
        </Form>
        <div className="relative mt-4">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">
              Or sign up with
            </span>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 mt-4">
           <Button variant="outline" onClick={handleGoogleSignIn} disabled={isLoading}>
             {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            <GoogleIcon className="mr-2 h-4 w-4" />
            Google
          </Button>
        </div>
      </CardContent>
      <div className="mt-4 p-6 pt-0 text-center text-sm">
        Already have an account?{' '}
        <Link href="/login" className="underline text-primary font-medium">
          Log in
        </Link>
      </div>
    </Card>
  );
}
