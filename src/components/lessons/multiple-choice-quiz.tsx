'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { QuizExercise } from '@/lib/types';
import { cn } from '@/lib/utils';

type MultipleChoiceQuizProps = {
  exercise: QuizExercise;
  language: string;
  onCheck: (isCorrect: boolean) => void;
  onSkip: () => void;
};

type SelectionStatus = 'unselected' | 'correct' | 'incorrect';

export default function MultipleChoiceQuiz({
  exercise,
  language,
  onCheck,
  onSkip,
}: MultipleChoiceQuizProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [selectionStatus, setSelectionStatus] = useState<SelectionStatus>('unselected');

  const handleOptionSelect = (option: string) => {
    if (selectedOption) return; // Prevent changing answer
    
    const isCorrect = option === exercise.answer;
    setSelectedOption(option);
    setSelectionStatus(isCorrect ? 'correct' : 'incorrect');

    // Delay before calling onCheck to allow user to see the result
    setTimeout(() => {
        onCheck(isCorrect);
    }, 1000);
  }

  return (
    <Card className="shadow-lg w-full">
      <CardHeader>
        <CardTitle className="text-2xl md:text-3xl font-bold text-center text-primary">
            {exercise.question}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-center p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {exercise.options.map(option => {
                 const isSelected = selectedOption === option;
                 const isCorrectAnswer = exercise.answer === option;

                 return (
                    <Button 
                        key={option}
                        variant="outline"
                        className={cn(
                            "h-auto p-4 text-base justify-center",
                            selectedOption && isCorrectAnswer && 'bg-green-200 border-green-500 text-green-800 dark:bg-green-800 dark:border-green-600 dark:text-white',
                            isSelected && selectionStatus === 'incorrect' && 'bg-red-200 border-red-500 text-red-800 dark:bg-red-800 dark:border-red-600 dark:text-white',
                            selectedOption && !isSelected && !isCorrectAnswer && 'opacity-50'
                        )}
                        onClick={() => handleOptionSelect(option)}
                        disabled={!!selectedOption}
                    >
                        {option}
                    </Button>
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
