"use client";

import { useState } from 'react';
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Mic, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { evaluateSpeech } from '@/lib/actions';
import { Progress } from '../ui/progress';
import { cn } from '@/lib/utils';
import type { PronunciationFeedbackOutput } from '@/ai/flows/pronunciation-feedback';

type PronunciationPracticeProps = {
  phrase: string;
  language: string;
};

type Status = 'idle' | 'recording' | 'evaluating' | 'complete';

export default function PronunciationPractice({ phrase, language }: PronunciationPracticeProps) {
  const [status, setStatus] = useState<Status>('idle');
  const [feedback, setFeedback] = useState<PronunciationFeedbackOutput | null>(null);

  const handleRecord = async () => {
    setStatus('recording');
    // Simulate recording for 2 seconds
    await new Promise(resolve => setTimeout(resolve, 2000));
    setStatus('evaluating');
    const result = await evaluateSpeech(phrase, language);
    setFeedback(result);
    setStatus('complete');
  };

  const handleReset = () => {
    setStatus('idle');
    setFeedback(null);
  };
  
  const accuracyPercent = feedback ? Math.round(feedback.accuracy * 100) : 0;
  
  const getAccuracyColor = (acc: number) => {
    if (acc >= 75) return 'bg-green-500';
    if (acc >= 50) return 'bg-yellow-500';
    return 'bg-red-500';
  }

  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle className="font-headline">Pronunciation Practice</CardTitle>
        <CardDescription>Practice saying the phrase below and get instant feedback from our AI tutor.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 text-center">
        <p className="text-2xl font-semibold font-headline text-primary">"{phrase}"</p>

        {status === 'idle' && (
          <Button size="lg" onClick={handleRecord}>
            <Mic className="mr-2 h-5 w-5" />
            Start Recording
          </Button>
        )}
        
        {status === 'recording' && (
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <Loader2 className="h-5 w-5 animate-spin"/>
                <span>Recording...</span>
            </div>
        )}

        {status === 'evaluating' && (
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>Evaluating your speech...</span>
          </div>
        )}

        {status === 'complete' && feedback && (
          <div className="space-y-4 text-left p-4 border rounded-lg bg-secondary/30">
            <h3 className="font-semibold text-lg">Feedback</h3>
            <div className='space-y-2'>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium">Accuracy Score</span>
                <span className={cn('font-bold text-lg', getAccuracyColor(accuracyPercent).replace('bg-','text-'))}>{accuracyPercent}%</span>
              </div>
              <Progress value={accuracyPercent} className="h-3 [&>div]:bg-green-500" indicatorClassName={getAccuracyColor(accuracyPercent)} />
            </div>
            <p className="text-sm text-muted-foreground p-3 bg-background rounded-md">
              <span className="font-semibold">AI Tutor:</span> {feedback.feedback}
            </p>
            <Button onClick={handleReset} variant="outline" className="w-full sm:w-auto">
              Try Again
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Add indicatorClassName prop to Progress component for custom color
const OriginalProgress = Progress;
(OriginalProgress as any).defaultProps = {
  ...((OriginalProgress as any).defaultProps || {}),
  indicatorClassName: ''
};

const CustomProgress = React.forwardRef<
  React.ElementRef<typeof OriginalProgress>,
  React.ComponentPropsWithoutRef<typeof OriginalProgress> & { indicatorClassName?: string }
>(({ className, value, indicatorClassName, ...props }, ref) => (
  <div ref={ref} className={cn('relative h-4 w-full overflow-hidden rounded-full bg-secondary', className)}>
    <div
      className={cn("h-full w-full flex-1 bg-primary transition-all", indicatorClassName)}
      style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
    />
  </div>
));
CustomProgress.displayName = "Progress";
// Override Progress to avoid modifying ui/progress.tsx
(Progress as any) = CustomProgress;