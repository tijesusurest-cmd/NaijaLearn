
'use client';
import type { Lesson } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

type LessonIntroProps = {
  lesson: Lesson;
  onStart: () => void;
};

export default function LessonIntro({ lesson, onStart }: LessonIntroProps) {
    const router = useRouter();

  return (
    <motion.div 
        className="max-w-2xl mx-auto p-4 md:p-0"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
    >
        <Button variant="ghost" onClick={() => router.back()} className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Lessons
        </Button>
      <Card className="overflow-hidden shadow-lg">
        {lesson.content.imageUrl && (
            <Image
                src={lesson.content.imageUrl}
                alt={lesson.title}
                width={800}
                height={400}
                className="w-full object-cover aspect-video"
                data-ai-hint="lesson content"
                priority
            />
        )}
        <CardHeader>
          <CardTitle className="font-headline text-3xl md:text-4xl">{lesson.title}</CardTitle>
          <CardDescription className="text-lg">{lesson.description}</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="prose prose-lg dark:prose-invert max-w-none">
                <p>{lesson.content.text}</p>
            </div>
        </CardContent>
        <CardFooter className="bg-muted/50 p-6">
            <Button size="lg" className="w-full" onClick={onStart}>
                Start Practice <ArrowRight className="ml-2 h-5 w-5"/>
            </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
