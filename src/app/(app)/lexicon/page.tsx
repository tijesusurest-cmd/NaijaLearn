
'use client';

import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useState, useMemo, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Book, Volume2, Calendar, Loader2, Pause } from 'lucide-react';
import type { LexiconEntry } from '@/lib/types';
import { getAudioForText } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { languages } from '@/lib/data';
import { yorubaLexicon } from '@/lib/data/yoruba-lexicon';
import { igboLexicon } from '@/lib/data/igbo-lexicon';
import { hausaLexicon } from '@/lib/data/hausa-lexicon';

type AudioStatus = 'idle' | 'loading' | 'playing';
type AudioState = {
    id: string | null;
    status: AudioStatus;
};


export default function LexiconPage() {
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();
    const [filter, setFilter] = useState('all');
    const [audioState, setAudioState] = useState<AudioState>({ id: null, status: 'idle' });
    
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const { toast } = useToast();

    useEffect(() => {
        audioRef.current = new Audio();
        audioRef.current.onended = () => {
            setAudioState(prevState => ({ ...prevState, status: 'idle' }));
        };
        return () => {
            audioRef.current?.pause();
            audioRef.current = null;
        }
    }, []); 


    const userDocRef = useMemoFirebase(
        () => (user && firestore ? doc(firestore, 'users', user.uid) : null),
        [user, firestore]
    );
    const { data: userData, isLoading: isUserDocLoading } = useDoc(userDocRef);

    const selectedLanguageId = userData?.selectedLanguage;
    const selectedLanguage = languages.find(l => l.id === selectedLanguageId);
    
    const lexiconData = useMemo(() => {
        let data: LexiconEntry[] = [];
        if (selectedLanguageId === 'yoruba') data = yorubaLexicon;
        if (selectedLanguageId === 'igbo') data = igboLexicon;
        if (selectedLanguageId === 'hausa') data = hausaLexicon;
        
        if (filter === 'all') return data;
        return data.filter(entry => entry.category === filter);
    }, [selectedLanguageId, filter]);
    
    const allLexiconData = useMemo(() => {
        if (selectedLanguageId === 'yoruba') return yorubaLexicon;
        if (selectedLanguageId === 'igbo') return igboLexicon;
        if (selectedLanguageId === 'hausa') return hausaLexicon;
        return [];
    }, [selectedLanguageId]);

    const categories = useMemo(() => {
        if (!allLexiconData) return [];
        const cats = new Set(allLexiconData.map(entry => entry.category));
        return ['all', ...Array.from(cats)];
    }, [allLexiconData]);

    const wordOfTheDay = useMemo(() => {
        if (!allLexiconData || allLexiconData.length === 0) return null;
        const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
        return allLexiconData[dayOfYear % allLexiconData.length];
    }, [allLexiconData]);

    const handlePlayAudio = async (entry: LexiconEntry) => {
        const wordId = entry.id;
        const currentAudio = audioRef.current;
        if (!currentAudio) return;

        if (currentAudio.src && audioState.id === wordId && audioState.status === 'playing') {
            currentAudio.pause();
            setAudioState({ id: wordId, status: 'idle' });
            return;
        }

        if (currentAudio.src && audioState.id === wordId && audioState.status === 'idle') {
            currentAudio.play();
            setAudioState({ id: wordId, status: 'playing' });
            return;
        }

        setAudioState({ id: wordId, status: 'loading' });
        try {
            if(!selectedLanguageId) throw new Error("No language selected");
            const audioDataUri = await getAudioForText(entry.orthography, selectedLanguageId);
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


    if(isUserLoading || isUserDocLoading) {
        return <LexiconSkeleton />;
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline tracking-tight flex items-center gap-2">
                    <Book className="h-8 w-8 text-primary"/>
                    {selectedLanguage?.name} Lexicon
                </h1>
                <p className="text-muted-foreground">Your personal {selectedLanguage?.name} dictionary.</p>
            </div>

            {wordOfTheDay && (
                 <Card className="bg-primary/10 border-primary">
                    <CardHeader>
                        <CardTitle className="flex items-center justify-between font-headline">
                           <div className="flex items-center gap-2">
                             <Calendar className="h-6 w-6"/> Word of the Day
                           </div>
                           <Button 
                                variant="ghost" 
                                size="icon" 
                                onClick={() => handlePlayAudio(wordOfTheDay)}
                                disabled={audioState.status === 'loading'}
                                className="text-primary hover:text-primary hover:bg-primary/10"
                            >
                               {audioState.id === wordOfTheDay.id && audioState.status === 'loading' ? <Loader2 className="h-5 w-5 animate-spin" /> : (audioState.id === wordOfTheDay.id && audioState.status === 'playing' ? <Pause className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />) }
                            </Button>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <h3 className="text-2xl font-bold text-primary">{wordOfTheDay.orthography}</h3>
                        <p className="text-lg text-muted-foreground italic">[{wordOfTheDay.ipa}]</p>
                        <p className="text-xl capitalize">{wordOfTheDay.english}</p>
                    </CardContent>
                </Card>
            )}

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Vocabulary</CardTitle>
                    <CardDescription>Filter by category to find specific words.</CardDescription>
                    <div className="flex flex-wrap gap-2 pt-4">
                        {categories.map(category => (
                             <Button 
                                key={category} 
                                variant={filter === category ? 'default' : 'outline'}
                                onClick={() => setFilter(category)}
                                className="capitalize"
                            >
                                {category}
                            </Button>
                        ))}
                    </div>
                </CardHeader>
                 <CardContent>
                    {lexiconData && lexiconData.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                           {lexiconData.map(entry => {
                                const isCurrent = audioState.id === entry.id;
                                const isLoading = isCurrent && audioState.status === 'loading';
                                const isPlaying = isCurrent && audioState.status === 'playing';

                                return (
                                <Card key={entry.id} className="p-4 flex flex-col justify-between">
                                    <div>
                                        <div className="flex justify-between items-start">
                                            <h3 className="text-lg font-semibold text-primary">{entry.orthography}</h3>
                                            <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full capitalize">{entry.category}</span>
                                        </div>
                                        <p className="text-sm text-muted-foreground italic">[{entry.ipa}]</p>
                                        <p className="capitalize mt-1">{entry.english}</p>
                                    </div>
                                     <Button 
                                        variant="ghost" 
                                        size="icon" 
                                        className="mt-2 self-end"
                                        onClick={() => handlePlayAudio(entry)}
                                        disabled={audioState.status === 'loading' && !isCurrent}
                                     >
                                        {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : (isPlaying ? <Pause className="h-5 w-5"/> : <Volume2 className="h-5 w-5" />)}
                                     </Button>
                                </Card>
                               )
                            })}
                        </div>
                    ) : (
                         <div className="text-center py-16 px-4 border-2 border-dashed rounded-lg">
                            <h3 className="text-lg font-semibold">No Words Found</h3>
                            <p className="text-muted-foreground mt-2">There are no words for this category yet. This may be because no data has been seeded for {selectedLanguage?.name}.</p>
                        </div>
                    )}
                 </CardContent>
            </Card>
        </div>
    )
}

function LexiconSkeleton() {
    return (
        <div className="space-y-8">
            <div>
                <Skeleton className="h-10 w-1/3 mb-2" />
                <Skeleton className="h-6 w-1/2" />
            </div>
             <Skeleton className="h-32 w-full" />
             <Card>
                <CardHeader>
                    <Skeleton className="h-8 w-1/4 mb-2" />
                    <Skeleton className="h-5 w-1/2" />
                     <div className="flex gap-2 pt-4">
                        <Skeleton className="h-10 w-20" />
                        <Skeleton className="h-10 w-20" />
                        <Skeleton className="h-10 w-20" />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <Skeleton className="h-32 w-full" />
                        <Skeleton className="h-32 w-full" />
                        <Skeleton className="h-32 w-full" />
                         <Skeleton className="h-32 w-full" />
                        <Skeleton className="h-32 w-full" />
                        <Skeleton className="h-32 w-full" />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
