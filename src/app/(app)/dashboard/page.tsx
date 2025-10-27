'use client';
import { Suspense } from 'react';
import { languages } from '@/lib/data';
import LanguageCard from '@/components/dashboard/language-card';
import RecommendedLessons from '@/components/dashboard/recommended-lessons';
import UserStats from '@/components/dashboard/user-stats';
import { Skeleton } from '@/components/ui/skeleton';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';

export default function DashboardPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'users', user.uid) : null),
    [firestore, user]
  );
  const { data: userData, isLoading: isUserDocLoading } = useDoc(userDocRef);

  const gamificationDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'gamification', user.uid) : null),
    [firestore, user]
  );
  const { data: gamificationData, isLoading: isGamificationLoading } =
    useDoc(gamificationDocRef);

  const userProgressDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'userProgress', user.uid) : null),
    [firestore, user]
  );
  const { data: userProgressData, isLoading: isProgressLoading } = useDoc(userProgressDocRef);

  if (isUserDocLoading || isGamificationLoading || isProgressLoading) {
    return <DashboardSkeleton />;
  }

  const activeLanguageId = userData?.selectedLanguage;
  
  // Dummy progress calculation until we have real progress
  const progress = Math.round(((userProgressData?.completedLessons?.length || 0) / 5) * 100);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Welcome back, {user?.displayName}!
        </h1>
        <p className="text-muted-foreground">
          Let's continue your language learning journey.
        </p>
      </div>

      <UserStats
        points={gamificationData?.points || 0}
        streak={gamificationData?.streaks || 0}
        level={userData?.level || 'beginner'}
      />

      <Suspense fallback={<RecommendedLessonsSkeleton />}>
        {user && <RecommendedLessons userId={user.uid} />}
      </Suspense>

      <div>
        <h2 className="text-2xl font-bold font-headline tracking-tight mb-4">
          Your Languages
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {languages.map((lang) => (
            <LanguageCard
              key={lang.id}
              language={lang}
              progress={activeLanguageId === lang.id ? progress : 0}
              isActive={activeLanguageId === lang.id}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <Skeleton className="h-10 w-1/3" />
        <Skeleton className="h-6 w-1/2" />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>

      <RecommendedLessonsSkeleton />
      
      <div className="space-y-4">
        <Skeleton className="h-8 w-1/4" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Skeleton className="h-80 w-full" />
            <Skeleton className="h-80 w-full" />
            <Skeleton className="h-80 w-full" />
        </div>
      </div>
    </div>
  );
}

function RecommendedLessonsSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-10 w-1/2" />
      <Skeleton className="h-8 w-3/4" />
      <div className="space-y-2">
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-20 w-full" />
      </div>
    </div>
  );
}
