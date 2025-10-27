import { lessons } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import PronunciationPractice from '@/components/lessons/pronunciation-practice';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, Clock } from 'lucide-react';

export default function LessonPage({ params }: { params: { lessonId: string } }) {
  const lesson = lessons.find((l) => l.id === params.lessonId);

  if (!lesson) {
    notFound();
  }

  const practicePhrase = lesson.exercises.speakingPractice[0]?.phrase;

  return (
    <div className="max-w-4xl mx-auto">
        <div className="mb-4">
            <Button variant="ghost" asChild>
                <Link href="/dashboard">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Dashboard
                </Link>
            </Button>
        </div>
      <Card>
        <CardHeader>
          {lesson.content.imageUrl && (
             <Image
                src={lesson.content.imageUrl}
                alt={lesson.title}
                width={800}
                height={400}
                className="rounded-lg object-cover aspect-video mb-4"
                data-ai-hint="people learning"
              />
          )}
          <CardTitle className="font-headline text-4xl">{lesson.title}</CardTitle>
          <CardDescription className="flex items-center gap-4 pt-2">
            <span className="capitalize px-2 py-1 bg-secondary text-secondary-foreground rounded-md text-xs font-medium">{lesson.difficulty}</span>
            <span className="flex items-center gap-1.5 text-xs"><Clock className="h-3 w-3" /> {lesson.duration} min</span>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="prose prose-lg max-w-none">
            <p>{lesson.content.text}</p>
          </div>
        </CardContent>
      </Card>
      
      {practicePhrase && (
        <PronunciationPractice phrase={practicePhrase} language={lesson.languageId} />
      )}
    </div>
  );
}
