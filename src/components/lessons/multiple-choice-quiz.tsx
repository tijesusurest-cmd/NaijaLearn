
'use client';

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { QuizExercise } from '@/lib/types';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

type MultipleChoiceQuizProps = {
  exercise: QuizExercise;
  onCheck: (isCorrect: boolean) => void;
  onSkip: () => void;
};

type SelectionStatus = 'unselected' | 'correct' | 'incorrect';

export default function MultipleChoiceQuiz({
  exercise,
  onCheck,
  onSkip,
}: MultipleChoiceQuizProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [selectionStatus, setSelectionStatus] = useState<SelectionStatus>('unselected');

  // Memoize the shuffled options to prevent re-shuffling on every render for the same question
  const shuffledOptions = useMemo(() => {
    return [...exercise.options].sort(() => Math.random() - 0.5);
  }, [exercise]);


  const handleOptionSelect = (option: string) => {
    if (selectedOption) return; // Prevent changing answer
    
    const isCorrect = option === exercise.answer;
    setSelectedOption(option);
    setSelectionStatus(isCorrect ? 'correct' : 'incorrect');

    // Delay before calling onCheck to allow user to see the result animation
    setTimeout(() => {
        onCheck(isCorrect);
    }, 1000);
  }

  return (
    <Card className="shadow-lg w-full border-none bg-transparent">
      <CardHeader>
        <CardTitle className="text-2xl md:text-3xl font-bold text-center">
            {exercise.question}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {shuffledOptions.map((option, index) => {
                 const isSelected = selectedOption === option;
                 const isCorrectAnswer = exercise.answer === option;

                 return (
                    <motion.div
                        key={option}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                        <Button 
                            variant="outline"
                            className={cn(
                                "h-auto w-full p-4 text-base justify-center border-2 text-foreground hover:bg-muted/80",
                                selectedOption && isCorrectAnswer && 'bg-green-100 border-green-500 text-green-800 dark:bg-green-800/30 dark:border-green-600 dark:text-white',
                                isSelected && selectionStatus === 'incorrect' && 'bg-red-100 border-red-500 text-red-800 dark:bg-red-800/30 dark:border-red-600 dark:text-white',
                                selectedOption && !isSelected && !isCorrectAnswer && 'opacity-50 pointer-events-none'
                            )}
                            onClick={() => handleOptionSelect(option)}
                            disabled={!!selectedOption}
                        >
                            {option}
                        </Button>
                    </motion.div>
                 )
            })}
        </div>
         <div className="mt-6 flex justify-end">
            <Button 
                variant="ghost" 
                onClick={onSkip}
                disabled={!!selectedOption}
                className="text-muted-foreground hover:text-primary"
            >
                Skip
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
