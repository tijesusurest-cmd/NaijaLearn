'use client';

import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Book, Volume2, Calendar } from 'lucide-react';
import type { LexiconEntry } from '@/lib/types';

export default function LexiconPage() {
    const firestore = useFirestore();
    const [filter, setFilter] = useState('all');

    const lexiconQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        const baseQuery = collection(firestore, 'courses/yoruba/lexicon');
        if (filter === 'all') {
            return baseQuery;
        }
        return query(baseQuery, where('category', '==', filter));
    }, [firestore, filter]);

    const { data: lexiconData, isLoading } = useCollection<LexiconEntry>(lexiconQuery);

    const categories = useMemo(() => {
        if (!lexiconData) return [];
        const cats = new Set(lexiconData.map(entry => entry.category));
        return ['all', ...Array.from(cats)];
    }, [lexiconData]);

    const wordOfTheDay = useMemo(() => {
        if (!lexiconData || lexiconData.length === 0) return null;
        // Simple logic: pick one based on the day of the year.
        const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
        return lexiconData[dayOfYear % lexiconData.length];
    }, [lexiconData]);

    // This is a placeholder function for when TTS is implemented
    const handlePlayAudio = (orthography: string) => {
        console.log(`Playing audio for: ${orthography}`);
        // In the future, this will call a server action to get the audio data.
    };

    if(isLoading) {
        return <LexiconSkeleton />;
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline tracking-tight flex items-center gap-2">
                    <Book className="h-8 w-8 text-primary"/>
                    Yoruba Lexicon
                </h1>
                <p className="text-muted-foreground">Your personal Yoruba dictionary.</p>
            </div>

            {wordOfTheDay && (
                 <Card className="bg-primary/10 border-primary">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 font-headline">
                           <Calendar className="h-6 w-6"/> Word of the Day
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
                           {lexiconData.map(entry => (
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
                                        onClick={() => handlePlayAudio(entry.orthography)}
                                        disabled // Remove this once TTS is implemented
                                     >
                                        <Volume2 className="h-5 w-5" />
                                     </Button>
                                </Card>
                            ))}
                        </div>
                    ) : (
                         <div className="text-center py-16 px-4 border-2 border-dashed rounded-lg">
                            <h3 className="text-lg font-semibold">No Words Found</h3>
                            <p className="text-muted-foreground mt-2">There are no words for this category yet. Try seeding the database!</p>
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