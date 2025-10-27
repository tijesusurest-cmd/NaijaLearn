"use client";

import { useState, useRef, useEffect } from 'react';
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Mic, Loader2, StopCircle, AlertTriangle } from 'lucide-react';
import { evaluateSpeech } from '@/lib/actions';
import { Progress as OriginalProgress } from '../ui/progress';
import { cn } from '@/lib/utils';
import type { PronunciationFeedbackOutput } from '@/ai/flows/pronunciation-feedback';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

// Define a custom Progress component that accepts an indicatorClassName
const ProgressWithIndicator = React.forwardRef<
  React.ElementRef<typeof OriginalProgress>,
  React.ComponentPropsWithoutRef<typeof OriginalProgress> & { indicatorClassName?: string }
>(({ className, value, indicatorClassName, ...props }, ref) => (
  <OriginalProgress
    ref={ref}
    className={cn("h-3", className)}
    {...props}
    value={value}
    indicatorClassName={indicatorClassName}
  />
));
ProgressWithIndicator.displayName = "ProgressWithIndicator";

type PronunciationPracticeProps = {
  phrase: string;
  language: string;
};

type Status = 'idle' | 'recording' | 'evaluating' | 'complete' | 'error';

export default function PronunciationPractice({ phrase, language }: PronunciationPracticeProps) {
  const [status, setStatus] = useState<Status>('idle');
  const [feedback, setFeedback] = useState<PronunciationFeedbackOutput | null>(null);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
  const [hasPermission, setHasPermission] = useState(true);
  const audioChunks = useRef<Blob[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    return () => {
      if (mediaRecorder) {
        mediaRecorder.stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [mediaRecorder]);

  const startRecording = async () => {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Media Devices API not supported.');
      }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setHasPermission(true);
      
      const recorder = new MediaRecorder(stream);
      setMediaRecorder(recorder);
      recorder.ondataavailable = event => {
        audioChunks.current.push(event.data);
      };
      recorder.onstop = async () => {
        const audioBlob = new Blob(audioChunks.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = async () => {
          const base64Audio = reader.result as string;
          setStatus('evaluating');
          const result = await evaluateSpeech(base64Audio, phrase, language);
          setFeedback(result);
          setStatus('complete');
        };
        audioChunks.current = [];
        stream.getTracks().forEach(track => track.stop()); // Stop the stream after recording
      };
      recorder.start();
      setStatus('recording');
    } catch (err) {
      console.error('Error starting recording:', err);
      setHasPermission(false);
      setStatus('error');
      toast({
        variant: "destructive",
        title: "Microphone Access Denied",
        description: "Please enable microphone permissions in your browser to practice pronunciation.",
      });
    }
  };

  const stopRecording = () => {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop();
    }
  };
  
  const handleReset = () => {
    setStatus('idle');
    setFeedback(null);
  };
  
  const score = feedback?.score ?? 0;
  
  const getAccuracyColor = (acc: number) => {
    if (acc >= 90) return 'bg-green-500';
    if (acc >= 70) return 'bg-yellow-500';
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
          <Button size="lg" onClick={startRecording}>
            <Mic className="mr-2 h-5 w-5" />
            Start Recording
          </Button>
        )}
        
        {status === 'recording' && (
          <Button size="lg" onClick={stopRecording} variant="destructive">
            <StopCircle className="mr-2 h-5 w-5" />
            Stop Recording
          </Button>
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
                <span className="text-sm font-medium">Pronunciation Score</span>
                <span className={cn('font-bold text-lg', getAccuracyColor(score).replace('bg-','text-'))}>{score}/100</span>
              </div>
              <ProgressWithIndicator value={score} indicatorClassName={getAccuracyColor(score)} />
            </div>
             <div className="text-sm text-muted-foreground p-3 bg-background rounded-md space-y-2">
                <p><span className="font-semibold text-foreground">Feedback:</span> {feedback.feedback}</p>
                <p><span className="font-semibold text-foreground">Suggestion:</span> {feedback.suggestion}</p>
            </div>
            <Button onClick={handleReset} variant="outline" className="w-full sm:w-auto">
              Try Again
            </Button>
          </div>
        )}

        {!hasPermission && status === 'error' && (
             <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Microphone Access Required</AlertTitle>
              <AlertDescription>
                You need to allow microphone access in your browser to use this feature. Please check your browser settings.
              </AlertDescription>
            </Alert>
        )}
      </CardContent>
    </Card>
  );
}
