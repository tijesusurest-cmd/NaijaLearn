'use client';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen } from 'lucide-react';
import Link from 'next/link';
import type { Lesson } from '@/lib/types';
import { useMemo } from 'react';

type ContinueLearningProps = {
  activeLessons: Lesson[];
  completedLessons: string[];
};

export default function ContinueLearning({ activeLessons, completedLessons }: ContinueLearningProps) {
  const nextLesson = useMemo(() => {
    // Find the first lesson in the active list that is not in the completed list
    return activeLessons.find(lesson => !completedLessons.includes(lesson.id));
  }, [activeLessons, completedLessons]);

  if (!nextLesson) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">You've completed all lessons!</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Congratulations on finishing all the lessons for this language. Practice what you've learned or try a new language!</p>
            </CardContent>
        </Card>
    )
  }

  return (
    <Card className="bg-primary/10 border-primary/40">
        <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
                <BookOpen />
                Continue Learning
            </CardTitle>
            <CardDescription>
                Pick up where you left off and continue your learning journey.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <h3 className="text-xl font-semibold">{nextLesson.title}</h3>
            <p className="text-muted-foreground mt-1 line-clamp-2">{nextLesson.description}</p>
        </CardContent>
        <CardFooter>
            <Button asChild>
                <Link href={`/lessons/${nextLesson.id}`}>
                    Start Lesson <ArrowRight className="ml-2" />
                </Link>
            </Button>
        </CardFooter>
    </Card>
  )
}
