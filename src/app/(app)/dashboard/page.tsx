'use client';
import { Suspense } from 'react';
import { languages, lessons } from '@/lib/data';
import LanguageCard from '@/components/dashboard/language-card';
import RecommendedLessons from '@/components/dashboard/recommended-lessons';
import UserStats from '@/components/dashboard/user-stats';
import { Skeleton } from '@/components/ui/skeleton';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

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
  const activeLanguage = languages.find(l => l.id === activeLanguageId);
  const activeLessons = lessons.filter(l => l.languageId === activeLanguageId);
  const completedLessonsCount = userProgressData?.completedLessons?.length || 0;
  const totalLessonsCount = activeLessons.length;
  const overallProgress = totalLessonsCount > 0 ? Math.round((completedLessonsCount / totalLessonsCount) * 100) : 0;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
            <h1 className="text-2xl md:text-3xl font-bold font-headline tracking-tight">
                Welcome back, {user?.displayName}!
            </h1>
            <p className="text-muted-foreground">
                Let's continue your language learning journey.
            </p>
        </div>
         {activeLanguage && (
             <div className="flex items-center gap-2">
                 <span className="text-2xl">{activeLanguage.flag}</span>
                 <span className="font-bold text-lg">{activeLanguage.name}</span>
             </div>
        )}
      </div>


      <UserStats
        points={gamificationData?.points || 0}
        streak={gamificationData?.streaks || 0}
      />
      
      <Card>
        <CardHeader>
            <CardTitle className="font-headline">Your Progress</CardTitle>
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


      {user && <RecommendedLessons userId={user.uid} />}

    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="h-6 w-1/2" />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>

      <Skeleton className="h-40 w-full" />

      <RecommendedLessonsSkeleton />
      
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
