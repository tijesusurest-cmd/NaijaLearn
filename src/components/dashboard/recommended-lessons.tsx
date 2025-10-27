'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { fetchRecommendedLessons } from "@/lib/actions";
import { Button } from "../ui/button";
import Link from 'next/link';
import { Lightbulb, ArrowRight } from "lucide-react";
import type { Lesson } from "@/lib/types";
import { useEffect, useState } from "react";
import { Skeleton } from "../ui/skeleton";

type RecommendedLesson = {
    lesson: Lesson;
    reason: string;
    lessonId: string;
    title: string;
}

function RecommendedLessonsSkeleton() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Skeleton className="h-6 w-6 rounded-full" />
        <Skeleton className="h-6 w-1/2" />
      </div>
      <Skeleton className="h-5 w-3/4" />
      <div className="space-y-4">
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
    </div>
  );
}


export default function RecommendedLessons({ userId }: { userId: string }) {
  const [recommended, setRecommended] = useState<RecommendedLesson[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadRecommendations() {
      setIsLoading(true);
      setError(null);
      try {
        const lessons = await fetchRecommendedLessons(userId);
        setRecommended(lessons);
      } catch (e) {
        console.error("Failed to fetch recommended lessons:", e);
        setError("Could not load recommendations.");
      } finally {
        setIsLoading(false);
      }
    }
    if (userId) {
      loadRecommendations();
    }
  }, [userId]);

  if (isLoading) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline">
                    <Lightbulb className="text-accent" />
                    Recommended For You
                </CardTitle>
                <CardDescription>
                    Personalized lessons to help you achieve your learning goals faster.
                </CardDescription>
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

  if (error) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline">
                    <Lightbulb className="text-accent" />
                    Recommended For You
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-destructive">{error}</p>
            </CardContent>
        </Card>
    )
  }

  if (recommended.length === 0) {
    return null; // Or a message saying no recommendations are available
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Lightbulb className="text-accent" />
          Recommended For You
        </CardTitle>
        <CardDescription>
          Personalized lessons to help you achieve your learning goals faster.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {recommended.map(({ lesson, reason }) => (
            <li key={lesson.id} className="p-4 rounded-lg border bg-secondary/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="font-semibold">{lesson.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{reason}</p>
              </div>
              <Button asChild variant="secondary" size="sm" className="shrink-0">
                <Link href={`/lessons/${lesson.id}`}>
                  Start Lesson <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}