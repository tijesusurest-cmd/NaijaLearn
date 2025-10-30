'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { Loader2 } from 'lucide-react';
import Link from 'next/link';
import Logo from '@/components/logo';

export default function LandingPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  if (loading || user) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background text-foreground">
        <div className="absolute top-8 left-8">
            <Logo />
        </div>
        <div className="text-center p-8">
            <h1 className="text-4xl font-bold font-headline mb-4">Welcome to NaijaLang</h1>
            <p className="text-lg text-muted-foreground mb-8">Your AI-powered journey to mastering Nigerian languages starts here.</p>
            <div className="space-x-4">
                <Link href="/login" className="px-6 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90">
                    Login
                </Link>
                <Link href="/signup" className="px-6 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/90">
                    Sign Up
                </Link>
            </div>
        </div>
    </div>
  );
}
