'use client';

import { useState, useRef, useEffect } from 'react';
import * as React from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Mic,
  Loader2,
  StopCircle,
  AlertTriangle,
  Volume2,
  RotateCw,
} from 'lucide-react';
import { evaluateAndSaveSpeech, getAudioForText } from '@/lib/actions';
import { Progress } from '../ui/progress';
import { cn } from '@/lib/utils';
import type { PronunciationFeedbackOutput } from '@/ai/flows/pronunciation-feedback';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { motion, AnimatePresence } from 'framer-motion';
import { useUser } from '@/firebase';

type PronunciationPracticeProps = {
  phrase: string;
  language: string;
  onCheck: (isCorrect: boolean, score: number) => void;
};

type Status = 'idle' | 'recording' | 'evaluating' | 'complete' | 'error';
type SpeakingStatus = 'idle' | 'loading' | 'speaking';


export default function PronunciationPractice({
  phrase,
  language,
  onCheck,
}: PronunciationPracticeProps) {
  const { user } = useUser();
  const [status, setStatus] = useState<Status>('idle');
  const [speakingStatus, setSpeakingStatus] = useState<SpeakingStatus>('idle');
  const [feedback, setFeedback] = useState<PronunciationFeedbackOutput | null>(
    null
  );
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(
    null
  );
  const [hasPermission, setHasPermission] = useState(true);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const audioChunks = useRef<Blob[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Cleanup audio object URL on unmount
    return () => {
      if (mediaRecorder) {
        mediaRecorder.stream.getTracks().forEach((track) => track.stop());
      }
      if (audioUrl) {
          URL.revokeObjectURL(audioUrl);
      }
    };
  }, [mediaRecorder, audioUrl]);

  const handleSpeak = async () => {
    if (speakingStatus !== 'idle') return;

    setSpeakingStatus('loading');
    try {
        const audioDataUri = await getAudioForText(phrase, language);
        setAudioUrl(audioDataUri);
    } catch (error) {
        toast({
            variant: 'destructive',
            title: 'TTS Failed',
            description: 'Could not generate audio for this phrase.',
        });
        setSpeakingStatus('idle');
    }
  };

  useEffect(() => {
    if (audioUrl && audioRef.current) {
        audioRef.current.play().catch(e => console.error("Audio play failed", e));
    }
  }, [audioUrl]);

  const startRecording = async () => {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Media Devices API not supported.');
      }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setHasPermission(true);

      const recorder = new MediaRecorder(stream, { mimeType: 'audio/webm' });
      setMediaRecorder(recorder);

      recorder.ondataavailable = (event) => {
        audioChunks.current.push(event.data);
      };

      recorder.onstop = async () => {
        if (!user) {
          toast({
            variant: 'destructive',
            title: 'Authentication Error',
            description: 'You must be logged in to save your score.',
          });
          setStatus('error');
          return;
        }

        const audioBlob = new Blob(audioChunks.current, { type: 'audio/webm' });
        audioChunks.current = [];
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);

        reader.onloadend = async () => {
          const base64Audio = reader.result as string;
          setStatus('evaluating');
          const result = await evaluateAndSaveSpeech(
            user.uid,
            base64Audio,
            phrase,
            language
          );
          setFeedback(result);
          setStatus('complete');
          onCheck(result.score >= 85, result.score);
        };
        stream.getTracks().forEach((track) => track.stop());
      };

      recorder.start();
      setStatus('recording');
    } catch (err) {
      console.error('Error starting recording:', err);
      setHasPermission(false);
      setStatus('error');
      toast({
        variant: 'destructive',
        title: 'Microphone Access Denied',
        description:
          'Please enable microphone permissions in your browser settings.',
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
    if (acc >= 85) return 'bg-green-500 text-green-500';
    if (acc >= 60) return 'bg-yellow-500 text-yellow-500';
    return 'bg-red-500 text-red-500';
  };

  const accuracyColor = getAccuracyColor(score);

  return (
    <Card className="mt-8 shadow-lg w-full">
      <CardHeader>
        <CardTitle className="font-headline text-center">
          Pronunciation Practice
        </CardTitle>
        <CardDescription className="text-center">
          Speak the phrase below.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 text-center">
        <div className="flex items-center justify-center gap-4">
          <Button variant="outline" size="icon" onClick={handleSpeak} disabled={speakingStatus !== 'idle'}>
            {speakingStatus === 'loading' ? <Loader2 className="h-5 w-5 animate-spin" /> : <Volume2 className="h-5 w-5" />}
          </Button>
          <p className="text-xl md:text-2xl font-semibold font-headline text-primary">
            "{phrase}"
          </p>
        </div>
        
        {audioUrl && (
            <audio 
                ref={audioRef}
                src={audioUrl} 
                onPlay={() => setSpeakingStatus('speaking')}
                onEnded={() => setSpeakingStatus('idle')}
                className="hidden"
            />
        )}


        <AnimatePresence mode="wait">
          {status === 'idle' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              key="idle"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  className="rounded-full w-24 h-24 shadow-lg bg-gradient-to-br from-primary to-green-400"
                  onClick={startRecording}
                >
                  <Mic className="h-10 w-10" />
                </Button>
              </motion.div>
            </motion.div>
          )}

          {status === 'recording' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              key="recording"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  onClick={stopRecording}
                  variant="destructive"
                  className="rounded-full w-24 h-24 shadow-lg"
                >
                  <StopCircle className="h-10 w-10 animate-pulse" />
                </Button>
              </motion.div>
            </motion.div>
          )}

          {status === 'evaluating' && (
            <motion.div
              className="flex flex-col items-center justify-center gap-2 text-muted-foreground h-24"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              key="evaluating"
            >
              <Loader2 className="h-8 w-8 animate-spin" />
              <span>Evaluating...</span>
            </motion.div>
          )}

          {status === 'complete' && feedback && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 text-left p-4 border rounded-lg bg-secondary/30"
              key="complete"
            >
              <h3
                className={cn(
                  'font-semibold text-lg text-center',
                  accuracyColor.replace('bg-', 'text-')
                )}
              >
                {score >= 85
                  ? 'Excellent!'
                  : score >= 60
                  ? 'Good Job!'
                  : 'Keep Practicing!'}
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium">
                    Pronunciation Score
                  </span>
                  <span
                    className={cn(
                      'font-bold text-lg',
                      accuracyColor.replace('bg-', 'text-')
                    )}
                  >
                    {score}/100
                  </span>
                </div>
                <Progress
                  value={score}
                  indicatorClassName={accuracyColor.replace('text-', 'bg-')}
                  className="h-3"
                />
              </div>
              <div className="text-sm text-muted-foreground p-3 bg-background rounded-md space-y-2">
                <p>
                  <span className="font-semibold text-foreground">
                    Feedback:
                  </span>{' '}
                  {feedback.feedback}
                </p>
                <p>
                  <span className="font-semibold text-foreground">
                    Suggestion:
                  </span>{' '}
                  {feedback.suggestion}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!hasPermission && status === 'error' && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Microphone Access Required</AlertTitle>
            <AlertDescription>
              You need to allow microphone access. Please check your browser
              settings.
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
