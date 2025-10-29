
'use client';

import { lessons } from '@/lib/data';
import { notFound, useRouter, useParams } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, ChevronLeft } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import MultipleChoiceQuiz from '@/components/lessons/multiple-choice-quiz';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useUser, useFirestore, updateDocumentNonBlocking } from '@/firebase';
import { doc, arrayUnion, increment } from 'firebase/firestore';
import LessonLearn from '@/components/lessons/lesson-learn';
import { getAudioForText } from '@/lib/actions';

type AudioStatus = 'idle' | 'loading' | 'playing';
type AudioState = {
    id: string | null;
    status: AudioStatus;
};


export default function LessonPage() {
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();

  const [phase, setPhase] = useState<'learn' | 'quiz'>('learn');
  const [step, setStep] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  
  const lessonId = params.lessonId as string;
  const lesson = lessons.find((l) => l.id === lessonId);

  const [audioState, setAudioState] = useState<AudioState>({ id: null, status: 'idle' });
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // This effect ensures the audio element is created on the client side
    // and sets up the 'onended' event listener.
    audioRef.current = new Audio();
    audioRef.current.onended = () => {
        // When audio finishes playing, reset the status to 'idle'
        setAudioState(prevState => ({ ...prevState, status: 'idle' }));
    };

    // Cleanup function to pause audio if the component unmounts
    return () => {
        audioRef.current?.pause();
        audioRef.current = null;
    }
  }, []); // Empty dependency array ensures this runs only once on mount.


   const playAudio = async (text: string, language: string) => {
        const wordId = text;
        const currentAudio = audioRef.current;
        if (!currentAudio) return;

        // If the same word is clicked while playing, pause it.
        if (currentAudio.src && audioState.id === wordId && audioState.status === 'playing') {
            currentAudio.pause();
            setAudioState({ id: wordId, status: 'idle' });
            return;
        }

        // If a paused word is clicked, play it.
        if (currentAudio.src && audioState.id === wordId && audioState.status === 'idle') {
            currentAudio.play();
            setAudioState({ id: wordId, status: 'playing' });
            return;
        }

        // If it's a new word, fetch and play.
        setAudioState({ id: wordId, status: 'loading' });
        try {
            const audioDataUri = await getAudioForText(text, language);
            currentAudio.src = audioDataUri;
            currentAudio.play();
            setAudioState({ id: wordId, status: 'playing' });
        } catch (error) {
            toast({
                variant: 'destructive',
                title: 'Audio Failed',
                description: 'Could not generate audio for this word.',
            });
            setAudioState({ id: null, status: 'idle' });
        }
    };


  if (!lesson) {
    notFound();
  }

  const exercises = lesson.exercises.quizzes;
  const currentExercise = exercises[step];
  
  const progress = Math.round(((step) / exercises.length) * 100);

  const handleCheck = (correct: boolean) => {
      setIsCorrect(correct);
      setShowResult(true);

      if (correct) {
          toast({
            title: "Correct!",
            description: "You selected the right answer.",
            variant: 'default',
          });
          if (user && firestore) {
              const gamificationRef = doc(firestore, 'gamification', user.uid);
              updateDocumentNonBlocking(gamificationRef, { points: increment(10) });
          }
      } else {
          toast({
            title: "Nice Try!",
            description: "That's not quite right. Let's keep practicing.",
            variant: 'destructive',
          });
      }
  };

  const handleLessonComplete = () => {
    if (user && firestore) {
      const userProgressRef = doc(firestore, 'userProgress', user.uid);
      updateDocumentNonBlocking(userProgressRef, {
        completedLessons: arrayUnion(lesson.id)
      });
       const gamificationRef = doc(firestore, 'gamification', user.uid);
       updateDocumentNonBlocking(gamificationRef, { points: increment(50) });
    }
  }

  const advanceStep = () => {
    setShowResult(false);
    if(step < exercises.length - 1) {
        setStep(step + 1);
    } else {
        handleLessonComplete();
        toast({ title: "Lesson Complete!", description: "Great job! You've finished this lesson." });
        router.push('/dashboard');
    }
  }

  const handlePrevious = () => {
    if(step > 0) {
      setStep(step - 1);
      setShowResult(false);
    } else {
      setPhase('learn');
    }
  }

  const handleContinue = () => {
    advanceStep();
  }

  const handleSkip = () => {
    toast({
        title: "Skipped!",
        description: `The correct answer was "${currentExercise.answer}".`,
    });
    advanceStep();
  };
  
  if (phase === 'learn') {
    return <LessonLearn lesson={lesson} onStart={() => setPhase('quiz')} playAudio={playAudio} audioState={audioState} />
  }

  return (
    <div className="flex flex-col h-full max-w-2xl mx-auto p-4 md:p-0">
       <div className="flex items-center gap-4 mb-8">
            <Button variant="ghost" size="icon" className="shrink-0" onClick={() => router.back()}>
                <ArrowLeft className="h-6 w-6" />
            </Button>
            <Button variant="outline" size="icon" className="shrink-0" onClick={handlePrevious}>
                <ChevronLeft className="h-6 w-6" />
                <span className="sr-only">Previous Question</span>
            </Button>
            <Progress value={progress} className="h-4 flex-1" />
       </div>
       
      <div className="flex-grow flex flex-col justify-center items-center text-center space-y-4">
        <AnimatePresence mode="wait">
            <motion.div
                key={step}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="w-full"
            >
              <h1 className="text-xl md:text-2xl font-bold mb-4">Choose the correct meaning</h1>
                
              {currentExercise && (
                  <MultipleChoiceQuiz
                      exercise={currentExercise}
                      language={lesson.languageId}
                      onCheck={handleCheck}
                      onSkip={handleSkip}
                  />
              )}
            </motion.div>
        </AnimatePresence>
      </div>
      
      <AnimatePresence>
        {showResult && (
             <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className={cn(
                    "fixed bottom-0 left-0 right-0 p-4 border-t-4",
                    isCorrect ? 'bg-green-100 border-green-500 dark:bg-green-900/50 dark:border-green-700' : 'bg-red-100 border-red-500 dark:bg-red-900/50 dark:border-red-700'
                )}
             >
                <div className="max-w-2xl mx-auto flex items-center justify-between">
                    <div>
                        <h2 className={cn("text-xl font-bold", isCorrect ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300')}>
                            {isCorrect ? 'Excellent!' : 'Good try!'}
                        </h2>
                        <p className={cn("text-sm", isCorrect ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400')}>
                            {isCorrect ? `You got it right!` : `The correct answer is "${currentExercise.answer}".`}
                        </p>
                    </div>
                    <Button onClick={handleContinue} className={cn(isCorrect ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700')}>
                        Continue
                    </Button>
                </div>
            </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
