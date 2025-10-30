'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useCollection, useMemoFirebase, useFirestore } from "@/firebase";
import { collection, query, orderBy, limit, doc, getDocs, where, documentId } from "firebase/firestore";
import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton";
import { Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { UserProfile } from "@/lib/types";
import { useAuth } from "@/hooks/use-auth";

type LeaderboardEntry = {
    rank: number;
    name: string;
    points: number;
    photoURL?: string;
    isCurrentUser: boolean;
};

export default function LeaderboardPage() {
    const { user } = useAuth();
    const firestore = useFirestore();

    const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const leaderboardQuery = useMemoFirebase(
        () => (firestore ? query(collection(firestore, 'gamification'), orderBy('points', 'desc'), limit(10)) : null),
        [firestore]
    );
    const { data: leaderboardData, isLoading: isLeaderboardLoading } = useCollection(leaderboardQuery);

    useEffect(() => {
        const fetchLeaderboardDetails = async () => {
            if (isLeaderboardLoading || !leaderboardData || !firestore) {
                return;
            }

            if (leaderboardData.length === 0) {
                setLeaderboard([]);
                setIsLoading(false);
                return;
            }

            const userIds = leaderboardData.map(entry => entry.id);
            const usersQuery = query(collection(firestore, 'users'), where(documentId(), 'in', userIds));
            
            try {
                const usersSnapshot = await getDocs(usersQuery);
                const usersData: Record<string, UserProfile> = {};
                usersSnapshot.forEach(doc => {
                    usersData[doc.id] = doc.data() as UserProfile;
                });

                const populatedLeaderboard = leaderboardData.map((entry, index) => {
                    const userData = usersData[entry.id];
                    return {
                        rank: index + 1,
                        name: userData?.name || 'Anonymous User',
                        points: entry.points,
                        photoURL: userData?.photoURL,
                        isCurrentUser: user?.uid === entry.id,
                    };
                });

                setLeaderboard(populatedLeaderboard);
            } catch (error) {
                console.error("Error fetching user details for leaderboard:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchLeaderboardDetails();
    }, [isLeaderboardLoading, leaderboardData, firestore, user?.uid]);


    if(isLoading) {
        return <LeaderboardSkeleton />
    }

    if(!leaderboard || leaderboard.length === 0) {
        return (
            <div className="space-y-8">
                <div>
                    <h1 className="text-3xl font-bold font-headline tracking-tight flex items-center gap-2">
                        <Trophy className="text-yellow-500 h-8 w-8"/>
                        Leaderboard
                    </h1>
                    <p className="text-muted-foreground">See how you rank against other learners.</p>
                </div>
                 <Card>
                    <CardContent className="p-12 text-center">
                        <p className="text-muted-foreground">The leaderboard is empty. Start learning to get on the board!</p>
                    </CardContent>
                </Card>
            </div>
        )
    }

    const getRankColor = (rank: number) => {
        if (rank === 1) return 'bg-yellow-400 text-yellow-900';
        if (rank === 2) return 'bg-gray-300 text-gray-800';
        if (rank === 3) return 'bg-yellow-600/70 text-yellow-950';
        return 'bg-muted text-muted-foreground';
    };
    
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline tracking-tight flex items-center gap-2">
                    <Trophy className="text-yellow-500 h-8 w-8"/>
                    Leaderboard
                </h1>
                <p className="text-muted-foreground">See how you rank against other learners.</p>
            </div>
            <Card>
                <CardContent className="p-0">
                    <ul className="divide-y">
                       {leaderboard.map((player, index) => (
                           <motion.li 
                             key={player.rank}
                             initial={{ opacity: 0, x: -20 }}
                             animate={{ opacity: 1, x: 0 }}
                             transition={{ duration: 0.3, delay: index * 0.05 }}
                             className={cn("p-4 flex items-center justify-between gap-4", player.isCurrentUser && "bg-primary/10")}>
                                <div className="flex items-center gap-4">
                                     <span className={cn("font-bold text-lg w-8 h-8 flex items-center justify-center rounded-full", getRankColor(player.rank))}>
                                        {player.rank}
                                     </span>
                                     <Image src={player.photoURL || `https://picsum.photos/seed/${player.rank}/100/100`} alt={player.name} width={40} height={40} className="rounded-full" data-ai-hint="profile avatar" />
                                     <span className="font-semibold">{player.name}</span>
                                </div>
                               <span className="font-bold text-primary">{player.points} XP</span>
                           </motion.li>
                       ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
    )
}


function LeaderboardSkeleton() {
    return (
        <div className="space-y-8">
            <div>
                <Skeleton className="h-10 w-1/2 mb-2" />
                <Skeleton className="h-6 w-2/3" />
            </div>
            <Card>
                <CardContent className="p-0">
                     <div className="space-y-2 p-4">
                        {[...Array(5)].map((_, i) => (
                             <div key={i} className="flex items-center justify-between gap-4 p-2">
                                <div className="flex items-center gap-4">
                                    <Skeleton className="h-8 w-8 rounded-full" />
                                    <Skeleton className="h-10 w-10 rounded-full" />
                                    <Skeleton className="h-6 w-32" />
                                </div>
                                <Skeleton className="h-6 w-16" />
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
