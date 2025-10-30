'use client';
import { Suspense } from 'react';
import { languages, lessons } from '@/lib/data';
import RecommendedLessons from '@/components/dashboard/recommended-lessons';
import UserStats from '@/components/dashboard/user-stats';
import { Skeleton } from '@/components/ui/skeleton';
import { useDoc, useMemoFirebase, useFirestore } from '@/firebase';
import { doc } from 'firebase/firestore';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import LanguageSwitcher from '@/components/dashboard/language-switcher';
import { useAuth } from '@/hooks/use-auth';
import ContinueLearning from '@/components/dashboard/continue-learning';
import WeeklyActivity from '@/components/dashboard/weekly-activity';
import type { UserProfile } from '@/lib/types';

export default function DashboardPage() {
  const { user, loading: isUserLoading } = useAuth();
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

  if (isUserLoading || isUserDocLoading || isGamificationLoading || isProgressLoading || !user) {
    return <DashboardSkeleton />;
  }

  const typedUserData = userData as UserProfile | null;
  const activeLanguageId = typedUserData?.selectedLanguage;
  const activeLanguage = languages.find(l => l.id === activeLanguageId);
  
  const activeLessons = lessons.filter(l => l.languageId === activeLanguageId);
  const totalLessonsCount = activeLessons.length;
  
  const allCompletedLessons = userProgressData?.completedLessons || [];
  
  const completedLessonsInLanguage = allCompletedLessons.filter(lessonId => {
    const lesson = lessons.find(l => l.id === lessonId);
    return lesson?.languageId === activeLanguageId;
  });
  
  const completedLessonsCount = completedLessonsInLanguage.length;
  
  const overallProgress = totalLessonsCount > 0 ? Math.round((completedLessonsCount / totalLessonsCount) * 100) : 0;
  const dailyGoal = typedUserData?.preferences?.dailyGoal || 'regular';

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
        <div>
            <h1 className="text-2xl md:text-3xl font-bold font-headline tracking-tight">
                Welcome back, {user?.displayName}!
            </h1>
            <p className="text-muted-foreground">
                Let's continue your language learning journey.
            </p>
        </div>
         {activeLanguageId && (
             <LanguageSwitcher 
                userId={user.uid}
                currentLanguageId={activeLanguageId}
             />
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
            <ContinueLearning activeLessons={activeLessons} completedLessons={allCompletedLessons} />
            <WeeklyActivity dailyGoal={dailyGoal} />
        </div>
        <div className="space-y-6">
             <UserStats
                points={gamificationData?.points || 0}
                streak={gamificationData?.streaks || 0}
            />
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Your Progress</CardTitle>
                    <CardDescription>{activeLanguage?.name || 'Language'}</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-muted-foreground">Overall Progress</span>
                        <span className="text-sm font-bold">{completedLessonsCount} / {totalLessonsCount} Lessons</span>
                    </div>
                    <Progress value={overallProgress} />
                    <Button asChild className="mt-4 w-full md:w-auto">
                        <Link href="/lessons">
                            View All Lessons
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
      </div>


      {user && <RecommendedLessons userId={user.uid} />}

    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div className="space-y-2">
          <Skeleton className="h-10 w-64" />
          <Skeleton className="h-6 w-48" />
        </div>
        <Skeleton className="h-10 w-36" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Skeleton className="h-40 w-full" />
          <Skeleton className="h-56 w-full" />
        </div>
        <div className="space-y-6">
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-48 w-full" />
        </div>
      </div>

      <RecommendedLessonsSkeleton />
      
    </div>
  );
}

function RecommendedLessonsSkeleton() {
  return (
    <Card>
        <CardHeader>
            <Skeleton className="h-8 w-1/2 mb-2" />
            <Skeleton className="h-5 w-3/4" />
        </CardHeader>
        <CardContent>
            <div className="space-y-4">
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-20 w-full" />
            </div>
        </CardContent>
    </Card>
  );
}
