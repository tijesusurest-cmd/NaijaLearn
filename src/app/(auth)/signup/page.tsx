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
import { useAuth, useUser, useFirestore, setDocumentNonBlocking } from '@/firebase';
import { initiateEmailSignUp, initiateGoogleSignIn } from '@/firebase/non-blocking-login';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { updateProfile } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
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
const setupNewUser = async (firestore: any, user: any) => {
    if (!user) return;

    const userRef = doc(firestore, 'users', user.uid);
    const userSnap = await getDoc(userRef);

    // Only create documents if the user is new
    if (!userSnap.exists()) {
        const userProgressRef = doc(firestore, 'userProgress', user.uid);
        const gamificationRef = doc(firestore, 'gamification', user.uid);

        setDocumentNonBlocking(userRef, {
            name: user.displayName,
            email: user.email,
            photoURL: user.photoURL || placeholderImages.find(p => p.id === 'user-avatar-1')?.imageUrl,
            selectedLanguage: 'yoruba',
            level: 'beginner'
        }, { merge: true });

        setDocumentNonBlocking(userProgressRef, {
            userId: user.uid,
            completedLessons: [],
            learningPath: [],
        }, { merge: true });
        
        setDocumentNonBlocking(gamificationRef, {
            userId: user.uid,
            points: 0,
            streaks: 0,
            badges: [],
        }, { merge: true });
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
      router.push('/dashboard');
    }
  }, [user, isUserLoading, router]);

  useEffect(() => {
    if(auth) {
      const unsubscribe = auth.onAuthStateChanged(async (newUser) => {
        if(newUser) {
          await setupNewUser(firestore, newUser);
        }
      });
      return () => unsubscribe();
    }
  }, [auth, firestore]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    try {
      initiateEmailSignUp(auth, values.email, values.password);

      const unsubscribe = auth.onAuthStateChanged(async (newUser) => {
        if (newUser) {
          unsubscribe();
          try {
            await updateProfile(newUser, { 
                displayName: values.name,
                photoURL: placeholderImages.find(p => p.id === 'user-avatar-1')?.imageUrl
            });

            // The onAuthStateChanged listener in the useEffect will handle setup
            
          } catch (profileError: any) {
            console.error('Error setting up user profile:', profileError);
            toast({
              variant: 'destructive',
              title: 'Profile Setup Failed',
              description:
                profileError.message || 'Could not set up your profile.',
            });
          } finally {
            setIsLoading(false);
          }
        }
      });
      
      const creationTimeout = setTimeout(() => {
        setIsLoading(false);
        unsubscribe();
        toast({
          variant: "destructive",
          title: "Sign Up Failed",
          description: "Could not create account. The email might be in use."
        })
      }, 8000)

      auth.onAuthStateChanged(newUser => {
        if(newUser) clearTimeout(creationTimeout);
      })


    } catch (error: any) {
      setIsLoading(false);
      toast({
        variant: 'destructive',
        title: 'Sign Up Failed',
        description:
          error.message || 'An unexpected error occurred. Please try again.',
      });
    }
  }

  const handleGoogleSignIn = () => {
    initiateGoogleSignIn(auth);
    // The useEffect with onAuthStateChanged will handle the user setup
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
           <Button variant="outline" onClick={handleGoogleSignIn}>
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
