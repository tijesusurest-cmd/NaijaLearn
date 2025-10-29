'use client';
import { useState, useEffect, useMemo } from 'react';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where, limit } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Loader2, Mic, Pause, RefreshCw, XCircle } from 'lucide-react';
import { evaluateAndSaveSpeech } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import type { PronunciationFeedbackOutput } from '@/ai/flows/pronunciation-feedback';

type RecordingStatus = 'idle' | 'recording' | 'processing' | 'finished';

export default function PronunciationPractice() {
    const { user } = useUser();
    const firestore = useFirestore();
    const { toast } = useToast();

    const [sentence, setSentence] = useState<{ id: string; text: string } | null>(null);
    const [status, setStatus] = useState<RecordingStatus>('idle');
    const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
    const [audioChunks, setAudioChunks] = useState<Blob[]>([]);
    const [feedback, setFeedback] = useState<PronunciationFeedbackOutput | null>(null);

    const sentenceQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        // For now, we fetch one random sentence. A real implementation might be more sophisticated.
        return query(collection(firestore, 'language_corpus'), where('language', '==', 'Hausa'), limit(10));
    }, [firestore]);

    const { data: sentences, isLoading } = useCollection(sentenceQuery);

    useEffect(() => {
        // Pick a random sentence from the fetched ones
        if (sentences && sentences.length > 0) {
            const randomSentence = sentences[Math.floor(Math.random() * sentences.length)];
            setSentence({ id: randomSentence.id, text: randomSentence.sentence });
        }
    }, [sentences]);

    const handleStartRecording = async () => {
        if (status === 'recording') {
            mediaRecorder?.stop();
            return;
        }

        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const recorder = new MediaRecorder(stream);
            setMediaRecorder(recorder);
            
            recorder.ondataavailable = (event) => {
                setAudioChunks(prev => [...prev, event.data]);
            };

            recorder.onstop = async () => {
                setStatus('processing');
                const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
                const reader = new FileReader();
                reader.readAsDataURL(audioBlob);
                reader.onloadend = async () => {
                    const base64Audio = reader.result as string;
                    if(user && sentence){
                        try {
                            const result = await evaluateAndSaveSpeech(user.uid, base64Audio, sentence.text, 'hausa');
                            setFeedback(result);
                            setStatus('finished');
                        } catch(e) {
                            toast({ variant: 'destructive', title: "Evaluation failed", description: "Could not get feedback." });
                            setStatus('idle');
                        } finally {
                             setAudioChunks([]);
                        }
                    }
                };
            };
            
            setAudioChunks([]);
            recorder.start();
            setStatus('recording');
        } catch (error) {
            toast({ variant: 'destructive', title: "Recording Error", description: "Could not access microphone." });
        }
    };

    const reset = () => {
        setStatus('idle');
        setFeedback(null);
        if (sentences && sentences.length > 0) {
             const randomSentence = sentences[Math.floor(Math.random() * sentences.length)];
             setSentence({ id: randomSentence.id, text: randomSentence.sentence });
        }
    }

    const getScoreColor = (score: number) => {
        if (score > 89) return 'bg-green-500';
        if (score > 69) return 'bg-yellow-500';
        return 'bg-red-500';
    }

    if (isLoading) {
        return <div className="flex items-center justify-center h-40"><Loader2 className="h-8 w-8 animate-spin" /></div>;
    }

    if (!sentence) {
        return <div className="text-center p-8">No practice sentences found for Hausa. Please check back after the corpus has been populated.</div>;
    }

    return (
        <Card className="w-full max-w-xl mx-auto">
            <CardContent className="p-6 text-center">
                <p className="text-muted-foreground mb-2">Practice this Hausa phrase:</p>
                <h2 className="text-2xl md:text-3xl font-semibold">{sentence.text}</h2>
            </CardContent>
            <CardFooter className="flex flex-col items-center justify-center p-6 bg-muted/50">
                {status === 'idle' && (
                    <Button size="lg" className="rounded-full h-20 w-20" onClick={handleStartRecording}>
                        <Mic className="h-10 w-10" />
                    </Button>
                )}
                 {status === 'recording' && (
                    <Button size="lg" variant="destructive" className="rounded-full h-20 w-20" onClick={handleStartRecording}>
                        <Pause className="h-10 w-10" />
                    </Button>
                )}
                {status === 'processing' && (
                    <div className="flex flex-col items-center gap-4">
                        <Loader2 className="h-10 w-10 animate-spin" />
                        <p className="text-muted-foreground">Evaluating your speech...</p>
                    </div>
                )}
                {status === 'finished' && feedback && (
                     <div className="w-full text-left">
                        <h3 className="font-bold text-lg">Your Result:</h3>
                        <div className="flex items-center gap-4 my-2">
                             <div className={cn("text-3xl font-bold p-4 rounded-lg", getScoreColor(feedback.score), 'text-white')}>{feedback.score}</div>
                             <div>
                                <p className="font-semibold">{feedback.feedback}</p>
                                <p className="text-sm text-muted-foreground">{feedback.suggestion}</p>
                             </div>
                        </div>
                        <Progress value={feedback.score} indicatorClassName={getScoreColor(feedback.score)} />
                        <Button className="mt-4 w-full" onClick={reset}>
                            <RefreshCw className="mr-2 h-4 w-4" /> Try another one
                        </Button>
                    </div>
                )}
            </CardFooter>
        </Card>
    );
}