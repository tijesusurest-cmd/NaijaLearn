import { lessons } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import PronunciationPractice from '@/components/lessons/pronunciation-practice';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, Clock, Check } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

export default async function LessonPage({ params }: { params: { lessonId: string } }) {
  const resolvedParams = await params;
  const lesson = lessons.find((l) => l.id === resolvedParams.lessonId);

  if (!lesson) {
    notFound();
  }

  const practicePhrase = lesson.exercises.speakingPractice[0]?.phrase;

  // Mock progress for UI purposes
  const progress = 33; 

  return (
    <div className="max-w-2xl mx-auto flex flex-col h-full">
       <div className="flex items-center gap-4 mb-4">
            <Link href="/dashboard">
                <Button variant="ghost" size="icon">
                    <ArrowLeft className="h-5 w-5" />
                </Button>
            </Link>
            <Progress value={progress} className="h-4 flex-1" />
       </div>
       
      <div className="flex-grow flex flex-col justify-center items-center text-center space-y-8 p-4">
         <h1 className="text-2xl md:text-3xl font-bold font-headline">{lesson.title}</h1>

         {lesson.content.imageUrl && (
             <Image
                src={lesson.content.imageUrl}
                alt={lesson.title}
                width={300}
                height={200}
                className="rounded-lg object-cover"
                data-ai-hint="people learning"
              />
          )}

          <div className="prose prose-xl max-w-none">
            <p>{lesson.content.text}</p>
          </div>
      </div>
      
      {practicePhrase && (
        <PronunciationPractice phrase={practicePhrase} language={lesson.languageId} />
      )}

      <div className="mt-auto pt-6 border-t">
         <Button className="w-full h-12 text-lg" disabled={!practicePhrase}>
            Check <Check className="ml-2 h-5 w-5" />
         </Button>
         <Button variant="ghost" className="w-full mt-2 text-muted-foreground">Skip</Button>
      </div>

    </div>
  );
}
