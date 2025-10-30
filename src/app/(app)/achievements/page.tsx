'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { badges as allBadges } from "@/lib/data";
import { useDoc, useMemoFirebase, useFirestore } from "@/firebase";
import { doc } from "firebase/firestore";
import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton";
import { Award } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/use-auth";


export default function AchievementsPage() {
    const { user, loading: isUserLoading } = useAuth();
    const firestore = useFirestore();

    const gamificationDocRef = useMemoFirebase(
        () => (user ? doc(firestore, 'gamification', user.uid) : null),
        [firestore, user]
    );
    const { data: gamificationData, isLoading: isGamificationLoading } = useDoc(gamificationDocRef);

    if(isUserLoading || isGamificationLoading) {
        return <AchievementsSkeleton />
    }

    if(!gamificationData) {
        return <div>Could not load achievements.</div>
    }

    const userBadges = allBadges.filter(b => gamificationData.badges?.includes(b.id));

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline tracking-tight flex items-center gap-2">
                    <Award className="text-yellow-500 h-8 w-8" />
                    Achievements
                </h1>
                <p className="text-muted-foreground">A gallery of all the badges you've earned.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Your Badge Collection</CardTitle>
                    <CardDescription>Each badge represents a milestone in your language learning journey. Keep up the great work!</CardDescription>
                </CardHeader>
                <CardContent>
                     {userBadges.length > 0 ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
                            {userBadges.map((badge, index) => (
                                <motion.div 
                                    key={badge.id} 
                                    className="flex flex-col items-center text-center gap-2 p-4 border rounded-lg hover:shadow-lg transition-shadow"
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.3, delay: index * 0.1 }}
                                >
                                     <Image src={badge.icon} alt={badge.name} width={100} height={100} className="rounded-full border-4 border-accent" data-ai-hint="award badge"/>
                                    <h3 className="font-semibold mt-2">{badge.name}</h3>
                                    <p className="text-xs text-muted-foreground">{badge.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16 px-4 border-2 border-dashed rounded-lg">
                            <h3 className="text-lg font-semibold">Your collection is empty!</h3>
                            <p className="text-muted-foreground mt-2">Start completing lessons and activities to earn badges.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}

function AchievementsSkeleton() {
    return (
        <div className="space-y-8">
             <div>
                <Skeleton className="h-10 w-1/3 mb-2"/>
                <Skeleton className="h-6 w-1/2"/>
            </div>
             <Card>
                <CardHeader>
                    <Skeleton className="h-8 w-1/4 mb-2"/>
                    <Skeleton className="h-5 w-1/2"/>
                </CardHeader>
                <CardContent>
                     <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
                        <Skeleton className="h-40 w-full" />
                        <Skeleton className="h-40 w-full" />
                        <Skeleton className="h-40 w-full" />
                     </div>
                </CardContent>
            </Card>
        </div>
    )
}
