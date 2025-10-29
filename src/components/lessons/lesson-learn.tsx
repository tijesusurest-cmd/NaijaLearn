'use client';
import type { Lesson, VocabularyItem } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Volume2, Loader2, Pause } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

type LessonLearnProps = {
  lesson: Lesson;
  onStart: () => void;
  playAudio: (text: string, language: string) => Promise<void>;
  audioState: { id: string | null; status: 'idle' | 'loading' | 'playing' };
};

export default function LessonLearn({ lesson, onStart, playAudio, audioState }: LessonLearnProps) {
    const router = useRouter();
    
    const handlePlayAudio = async (item: VocabularyItem) => {
        await playAudio(item.word, lesson.languageId);
    }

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
            <h3 className="font-bold text-xl mb-4 font-headline">Vocabulary for this lesson:</h3>
            <div className="space-y-4">
              {lesson.content.vocabulary.map((item, index) => {
                const isCurrent = audioState.id === item.word;
                const isLoading = isCurrent && audioState.status === 'loading';
                const isPlaying = isCurrent && audioState.status === 'playing';

                return (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div>
                        <p className="font-semibold text-lg text-primary">{item.word}</p>
                        <p className="text-muted-foreground">{item.meaning}</p>
                    </div>
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => handlePlayAudio(item)}
                        disabled={audioState.status === 'loading' && !isCurrent}
                    >
                        {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : (isPlaying ? <Pause className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />)}
                        <span className="sr-only">Play audio</span>
                    </Button>
                    </div>
                )
              })}
            </div>
             <div className="prose prose-lg dark:prose-invert max-w-none mt-6">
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
