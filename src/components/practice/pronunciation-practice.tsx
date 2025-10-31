'use client';
import { useState, useEffect, useMemo, useRef } from 'react';
import { useDoc, useMemoFirebase, useFirestore } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Loader2, Mic, Pause, RefreshCw, Volume2, ArrowLeft, ArrowRight } from 'lucide-react';
import { getAudioForText } from '@/lib/actions';
import { evaluateAndSaveSpeech } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import type { PronunciationFeedbackOutput } from '@/ai/flows/pronunciation-feedback';
import { lessons } from '@/lib/data';
import type { VocabularyItem } from '@/lib/types';
import Confetti from 'react-confetti';
import { useAuth } from '@/hooks/use-auth';

type RecordingStatus = 'idle' | 'recording' | 'processing' | 'finished';
type AudioStatus = 'idle' | 'loading' | 'playing';
type AudioState = {
    id: string | null;
    status: AudioStatus;
};

export default function PronunciationPractice() {
    const { user, loading: isUserLoading } = useAuth();
    const { toast } = useToast();
    const firestore = useFirestore();

    const [practiceItemIndex, setPracticeItemIndex] = useState(0);
    const [language, setLanguage] = useState<string | null>(null);
    const [status, setStatus] = useState<RecordingStatus>('idle');
    const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
    const [audioChunks, setAudioChunks] = useState<Blob[]>([]);
    const [feedback, setFeedback] = useState<PronunciationFeedbackOutput | null>(null);
    const [showConfetti, setShowConfetti] = useState(false);
    
    const [audioState, setAudioState] = useState<AudioState>({ id: null, status: 'idle' });
    const audioRef = useRef<HTMLAudioElement | null>(null);


    useEffect(() => {
        if (typeof window !== 'undefined') {
            audioRef.current = new Audio();
            audioRef.current.onended = () => {
                setAudioState(prevState => ({ ...prevState, status: 'idle' }));
            };
        }
        return () => {
            audioRef.current?.pause();
            audioRef.current = null;
        }
    }, []);

    const userDocRef = useMemoFirebase(
        () => (user ? doc(firestore, 'users', user.uid) : null),
        [firestore, user]
    );
    const { data: userData, isLoading: isUserDocLoading } = useDoc(userDocRef);

    const practicePhrases = useMemo(() => {
        if (!userData?.selectedLanguage) return [];
        
        const langLessons = lessons.filter(l => l.languageId === userData.selectedLanguage);
        // Flatten all vocabulary from all lessons for the selected language
        return langLessons.flatMap(l => l.content.vocabulary);

    }, [userData?.selectedLanguage]);
    
    const practiceItem = useMemo(() => {
        if (practicePhrases.length === 0) return null;
        return practicePhrases[practiceItemIndex];
    }, [practicePhrases, practiceItemIndex]);


    useEffect(() => {
        if (userData?.selectedLanguage) {
            setLanguage(userData.selectedLanguage);
        }
        if (practicePhrases.length > 0) {
            setPracticeItemIndex(Math.floor(Math.random() * practicePhrases.length));
        }
    }, [practicePhrases, userData?.selectedLanguage]);

    const playAudio = async (text: string) => {
        const wordId = text;
        const currentAudio = audioRef.current;
        if (!currentAudio || !language) return;

        if (audioState.status === 'playing' && audioState.id === wordId) {
            currentAudio.pause();
            setAudioState({ id: wordId, status: 'idle' });
            return;
        }

        setAudioState({ id: wordId, status: 'loading' });
        try {
            const audioDataUri = await getAudioForText(text, language, true);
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
                    if(user && practiceItem && language){
                        try {
                            const result = await evaluateAndSaveSpeech(user.uid, base64Audio, practiceItem.word, language);
                            setFeedback(result);
                            setStatus('finished');
                            if (result.score >= 70) {
                                setShowConfetti(true);
                            }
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
    
    const changePhrase = (direction: 'next' | 'prev') => {
        setStatus('idle');
        setFeedback(null);
        setShowConfetti(false);
        if (practicePhrases.length > 0) {
            if (direction === 'next') {
                setPracticeItemIndex((prevIndex) => (prevIndex + 1) % practicePhrases.length);
            } else {
                setPracticeItemIndex((prevIndex) => (prevIndex - 1 + practicePhrases.length) % practicePhrases.length);
            }
        }
    };

    const getScoreColor = (score: number) => {
        if (score > 89) return 'bg-green-500';
        if (score > 69) return 'bg-yellow-500';
        return 'bg-red-500';
    }

    if (isUserLoading || isUserDocLoading) {
        return <div className="flex items-center justify-center h-40"><Loader2 className="h-8 w-8 animate-spin" /></div>;
    }

    if (!practiceItem) {
        return <div className="text-center p-8">No practice phrases found. Please select a language in your profile and ensure lessons are available.</div>;
    }
    
    const isCurrentAudio = audioState.id === practiceItem.word;
    const isAudioLoading = isCurrentAudio && audioState.status === 'loading';
    const isAudioPlaying = isCurrentAudio && audioState.status === 'playing';

    return (
        <Card className="w-full max-w-xl mx-auto overflow-hidden">
            {showConfetti && <Confetti recycle={false} onConfettiComplete={() => setShowConfetti(false)} />}
            <CardContent className="p-6 text-center">
                 <div className="flex items-center justify-center gap-4">
                    <Button variant="ghost" size="icon" onClick={() => changePhrase('prev')} disabled={status !== 'idle'}>
                        <ArrowLeft className="h-6 w-6"/>
                    </Button>
                    <div className="flex-grow">
                        <p className="text-muted-foreground mb-2">Practice this {language ? (language.charAt(0).toUpperCase() + language.slice(1)) : ''} phrase:</p>
                        <div className="flex justify-center items-center gap-2">
                            <h2 className="text-2xl md:text-3xl font-semibold">{practiceItem.word}</h2>
                             <Button 
                                variant="ghost" 
                                size="icon" 
                                onClick={() => playAudio(practiceItem!.word)}
                                disabled={audioState.status === 'loading'}
                                className="text-primary hover:text-primary hover:bg-primary/10"
                            >
                               {isAudioLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : (isAudioPlaying ? <Pause className="h-6 w-6" /> : <Volume2 className="h-6 w-6" />) }
                            </Button>
                        </div>
                        <p className="text-lg text-muted-foreground">({practiceItem.meaning})</p>
                    </div>
                     <Button variant="ghost" size="icon" onClick={() => changePhrase('next')} disabled={status !== 'idle'}>
                        <ArrowRight className="h-6 w-6"/>
                    </Button>
                </div>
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
                        <Progress value={feedback.score} className={getScoreColor(feedback.score)} />
                        <Button className="mt-4 w-full" onClick={() => changePhrase('next')}>
                            <ArrowRight className="mr-2 h-4 w-4" /> Next Phrase
                        </Button>
                    </div>
                )}
            </CardFooter>
        </Card>
    );
}

    