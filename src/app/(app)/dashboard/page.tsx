import { Suspense } from "react";
import { languages, user } from "@/lib/data";
import LanguageCard from "@/components/dashboard/language-card";
import RecommendedLessons from "@/components/dashboard/recommended-lessons";
import UserStats from "@/components/dashboard/user-stats";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardPage() {
  const activeLanguageId = user.profile.selectedLanguage;
  
  // Dummy progress calculation
  const progress = Math.round((user.progress.lessonsCompleted.length / 5) * 100);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Welcome back, {user.profile.name}!
        </h1>
        <p className="text-muted-foreground">
          Let's continue your language learning journey.
        </p>
      </div>

      <UserStats />

      <Suspense fallback={<RecommendedLessonsSkeleton />}>
        <RecommendedLessons userId={user.userId} />
      </Suspense>

      <div>
        <h2 className="text-2xl font-bold font-headline tracking-tight mb-4">Your Languages</h2>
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
    )
}
