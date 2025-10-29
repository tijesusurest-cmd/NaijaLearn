
'use client';

import { lessons } from '@/lib/data';
import { notFound, useRouter } from 'next/navigation';
import { useState, use } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import MultipleChoiceQuiz from '@/components/lessons/multiple-choice-quiz';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function LessonPage({ params }: { params: { lessonId: string } }) {
  const router = useRouter();
  const { toast } = useToast();
  const [step, setStep] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  
  const { lessonId } = use(params);
  const lesson = lessons.find((l) => l.id === lessonId);

  if (!lesson) {
    notFound();
  }

  const exercises = lesson.exercises.quizzes;
  const currentExercise = exercises[step];
  
  const progress = Math.round(((step) / exercises.length) * 100);

  const handleCheck = (correct: boolean) => {
      setIsCorrect(correct);
      setShowResult(true);

      toast({
        title: correct ? "Correct!" : "Nice Try!",
        description: correct ? "You selected the right answer." : "That's not quite right. Try again!",
        variant: correct ? 'default' : 'destructive',
      });
  };

  const advanceStep = () => {
    setShowResult(false);
    if(step < exercises.length - 1) {
        setStep(step + 1);
    } else {
        toast({ title: "Lesson Complete!", description: "Great job! You've finished this lesson." });
        router.push('/dashboard');
    }
  }

  const handleContinue = () => {
    setShowResult(false);
    advanceStep();
  }

  return (
    <div className="flex flex-col h-full max-w-2xl mx-auto p-4 md:p-0">
       <div className="flex items-center gap-4 mb-8">
            <Button variant="ghost" size="icon" className="shrink-0" onClick={() => router.back()}>
                <ArrowLeft className="h-6 w-6" />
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
              <h1 className="text-xl md:text-2xl font-bold mb-4">Listen and choose the correct meaning</h1>
                
              {currentExercise && (
                  <MultipleChoiceQuiz
                      exercise={currentExercise}
                      language={lesson.languageId}
                      onCheck={handleCheck}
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
                    isCorrect ? 'bg-green-100 border-green-500' : 'bg-red-100 border-red-500'
                )}
             >
                <div className="max-w-2xl mx-auto flex items-center justify-between">
                    <div>
                        <h2 className={cn("text-xl font-bold", isCorrect ? 'text-green-700' : 'text-red-700')}>
                            {isCorrect ? 'Excellent!' : 'Good try!'}
                        </h2>
                        <p className={cn("text-sm", isCorrect ? 'text-green-600' : 'text-red-600')}>
                            {isCorrect ? "You're a natural!" : "Let's keep practicing."}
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
