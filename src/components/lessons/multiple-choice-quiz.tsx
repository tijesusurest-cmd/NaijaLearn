'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Volume2, Loader2 } from 'lucide-react';
import { getAudioForText } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import type { QuizExercise } from '@/lib/types';
import { cn } from '@/lib/utils';

type MultipleChoiceQuizProps = {
  exercise: QuizExercise;
  language: string;
  onCheck: (isCorrect: boolean) => void;
};

type AudioStatus = 'idle' | 'loading' | 'playing';
type SelectionStatus = 'unselected' | 'correct' | 'incorrect';

export default function MultipleChoiceQuiz({
  exercise,
  language,
  onCheck,
}: MultipleChoiceQuizProps) {
  const [audioStatus, setAudioStatus] = useState<AudioStatus>('idle');
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [selectionStatus, setSelectionStatus] = useState<SelectionStatus>('unselected');

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Pre-load audio when the component mounts
    handlePlayAudio();
  }, [exercise.question]);

  const handlePlayAudio = async () => {
    if (audioStatus === 'loading' || audioStatus === 'playing') return;

    setAudioStatus('loading');
    try {
      const audioDataUri = await getAudioForText(exercise.question, language);
      if (audioRef.current) {
        audioRef.current.src = audioDataUri;
        audioRef.current.play();
        setAudioStatus('playing');
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Audio Failed',
        description: 'Could not generate audio for this phrase.',
      });
      setAudioStatus('idle');
    }
  };

  // Effect to handle audio ending
  if (audioRef.current) {
    audioRef.current.onended = () => {
      setAudioStatus('idle');
    };
  }
  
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
        <audio ref={audioRef} className="hidden" />
      <CardContent className="space-y-6 text-center p-6">
        <Button
          variant="outline"
          size="icon"
          className="h-20 w-20 rounded-full mx-auto"
          onClick={handlePlayAudio}
          disabled={audioStatus !== 'idle'}
        >
          {audioStatus === 'loading' ? (
            <Loader2 className="h-10 w-10 animate-spin" />
          ) : (
            <Volume2 className="h-10 w-10 text-primary" />
          )}
        </Button>
        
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
                            isSelected && selectionStatus === 'incorrect' && 'bg-red-200 border-red-500 text-red-800',
                            selectedOption && isCorrectAnswer && 'bg-green-200 border-green-500 text-green-800'
                        )}
                        onClick={() => handleOptionSelect(option)}
                        disabled={!!selectedOption}
                    >
                        {option}
                    </Button>
                 )
            })}
        </div>
      </CardContent>
    </Card>
  );
}
