import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { fetchRecommendedLessons } from "@/lib/actions";
import { Button } from "../ui/button";
import Link from 'next/link';
import { Lightbulb, ArrowRight } from "lucide-react";
import type { Lesson } from "@/lib/types";

export default async function RecommendedLessons({ userId }: { userId: string }) {
  const recommended = await fetchRecommendedLessons(userId);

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
