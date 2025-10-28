'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy, limit } from "firebase/firestore";
import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton";
import { Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function LeaderboardPage() {
    const { user } = useUser();
    const firestore = useFirestore();

    const leaderboardQuery = useMemoFirebase(
        () => (firestore ? query(collection(firestore, 'gamification'), orderBy('points', 'desc'), limit(10)) : null),
        [firestore]
    );
    const { data: leaderboardData, isLoading: isLeaderboardLoading } = useCollection(leaderboardQuery);

    const usersQuery = useMemoFirebase(
        () => (firestore ? collection(firestore, 'users') : null),
        [firestore]
    );
    const { data: usersData, isLoading: isUsersLoading } = useCollection(usersQuery);

    if(isLeaderboardLoading || isUsersLoading) {
        return <LeaderboardSkeleton />
    }

    if(!leaderboardData || !usersData) {
        return <div>Could not load leaderboard.</div>
    }

    const leaderboard = leaderboardData.map((entry, index) => {
        // The document ID in the 'gamification' collection is the user's UID
        const userId = entry.id;
        const userData = usersData.find(u => u.id === userId);
        return {
            rank: index + 1,
            name: userData?.name || 'Anonymous User',
            points: entry.points,
            photoURL: userData?.photoURL,
            isCurrentUser: user?.uid === userId,
        };
    });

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
