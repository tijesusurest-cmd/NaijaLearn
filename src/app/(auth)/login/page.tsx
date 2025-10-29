
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { useAuth, useUser, useFirestore } from '@/firebase';
import { initiateEmailSignIn, initiateGoogleSignIn, initiatePasswordReset } from '@/firebase/non-blocking-login';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { GoogleIcon } from '@/components/icons/google';
import { doc, getDoc, setDoc, Firestore } from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { placeholderImages } from '@/lib/placeholder-images.json';

const formSchema = z.object({
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
  password: z.string().min(1, {
    message: 'Password is required.',
  }),
});

const resetSchema = z.object({
  resetEmail: z.string().email({
    message: 'Please enter a valid email address.',
  }),
});

// Function to set up a new user profile in Firestore
const setupNewUser = async (firestore: Firestore, user: User) => {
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

export default function LoginPage() {
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });
  
  const resetForm = useForm<z.infer<typeof resetSchema>>({
    resolver: zodResolver(resetSchema),
    defaultValues: {
      resetEmail: '',
    },
  });

  useEffect(() => {
    if (!isUserLoading && user && firestore) {
      const checkOnboarding = async () => {
        const userRef = doc(firestore, 'users', user.uid);
        const userSnap = await getDoc(userRef);
        if (userSnap.exists() && userSnap.data().selectedLanguage) {
          router.push('/dashboard');
        } else {
          router.push('/onboarding');
        }
      };
      checkOnboarding();
    }
  }, [user, isUserLoading, router, firestore]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    if (!auth || !firestore) {
        toast({ variant: 'destructive', title: 'Authentication service not ready.' });
        setIsLoading(false);
        return;
    }
    try {
      const userCredential = await initiateEmailSignIn(auth, values.email, values.password);
      await setupNewUser(firestore, userCredential.user);
      // The useEffect will handle redirection.
    } catch (error: any) {
      setIsLoading(false);
      let title = 'Login Failed';
      let description = 'An unexpected error occurred. Please try again.';

      switch (error.code) {
        case 'auth/user-not-found':
          title = 'User Not Found';
          description = 'No account found with this email address. Please sign up first.';
          break;
        case 'auth/wrong-password':
        case 'auth/invalid-credential':
          title = 'Invalid Credentials';
          description = 'The password you entered is incorrect. Please try again.';
          break;
        case 'auth/too-many-requests':
          title = 'Too Many Attempts';
          description = 'Access to this account has been temporarily disabled due to many failed login attempts. You can reset your password or try again later.';
          break;
         case 'auth/email-not-verified':
            title = 'Email Not Verified';
            description = 'Please check your inbox and verify your email address before logging in.';
            break;
        default:
            console.error('Login error:', error);
            break;
      }
      
      toast({
        variant: 'destructive',
        title: title,
        description: description,
      });
    }
  }

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    if (!auth || !firestore) {
        toast({ variant: 'destructive', title: 'Authentication service not ready.' });
        setIsLoading(false);
        return;
    }
    try {
        const result = await initiateGoogleSignIn(auth);
        await setupNewUser(firestore, result.user);
        // The useEffect will handle redirection.
    } catch (error: any) {
        setIsLoading(false);
        toast({
            variant: "destructive",
            title: "Google Sign-In Failed",
            description: "Could not sign in with Google. Please try again."
        });
    }
  }

  async function onResetSubmit(values: z.infer<typeof resetSchema>) {
    setIsResetting(true);
    if (!auth) {
        toast({ variant: 'destructive', title: 'Authentication service not ready.' });
        setIsResetting(false);
        return;
    }
    try {
        await initiatePasswordReset(auth, values.resetEmail);
        toast({
            title: 'Password Reset Email Sent',
            description: `If an account exists for ${values.resetEmail}, you will receive a password reset link.`,
        });
        setResetDialogOpen(false);
        resetForm.reset();
    } catch (error: any) {
        toast({
            variant: 'destructive',
            title: 'Reset Failed',
            description: 'Could not send password reset email. Please try again.',
        });
    } finally {
        setIsResetting(false);
    }
  }
  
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
        <CardTitle className="text-2xl font-headline">Login</CardTitle>
        <CardDescription>
          Welcome back! Please enter your details to continue.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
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
                    <div className="flex items-center">
                        <FormLabel>Password</FormLabel>
                         <Dialog open={resetDialogOpen} onOpenChange={setResetDialogOpen}>
                            <DialogTrigger asChild>
                                <Button variant="link" className="ml-auto p-0 h-auto text-sm">
                                    Forgot Password?
                                </Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Reset Password</DialogTitle>
                                    <DialogDescription>
                                        Enter your email address and we will send you a link to reset your password.
                                    </DialogDescription>
                                </DialogHeader>
                                <Form {...resetForm}>
                                    <form onSubmit={resetForm.handleSubmit(onResetSubmit)} className="grid gap-4 py-4">
                                        <FormField
                                            control={resetForm.control}
                                            name="resetEmail"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel className="sr-only">Email</FormLabel>
                                                    <FormControl>
                                                        <Input type="email" placeholder="m@example.com" {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <DialogFooter>
                                            <Button type="button" variant="secondary" onClick={() => setResetDialogOpen(false)}>Cancel</Button>
                                            <Button type="submit" disabled={isResetting}>
                                                {isResetting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                                Send Reset Link
                                            </Button>
                                        </DialogFooter>
                                    </form>
                                </Form>
                            </DialogContent>
                        </Dialog>
                    </div>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading}>
               {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Sign In
            </Button>
          </form>
        </Form>
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">
              Or continue with
            </span>
          </div>
        </div>
        <div className="grid grid-cols-1">
          <Button variant="outline" onClick={handleGoogleSignIn} disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            <GoogleIcon className="mr-2 h-4 w-4" />
            Google
          </Button>
        </div>
      </CardContent>
      <CardFooter className="justify-center text-sm">
        Don't have an account?{' '}
        <Button asChild variant="link" className="px-1">
            <Link href="/signup">Sign up</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
