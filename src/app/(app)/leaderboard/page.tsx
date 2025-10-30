'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useFirestore } from '@/firebase';
import { collection, query, getDocs, doc, getDoc, Firestore } from 'firebase/firestore';
import Image from 'next/image';
import { Skeleton } from '@/components/ui/skeleton';
import { Trophy } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import type { UserProfile, Gamification } from '@/lib/types';
import { useAuth } from '@/hooks/use-auth';
import { useEffect, useState } from 'react';
import { errorEmitter, FirestorePermissionError } from '@/firebase';


type LeaderboardEntry = {
  id: string;
  name: string;
  points: number;
  photoURL?: string;
  isCurrentUser: boolean;
  rank: number;
};

async function fetchLeaderboardData(firestore: Firestore, currentUserId: string) {
    const usersQuery = query(collection(firestore, 'users'));
    const usersSnapshot = await getDocs(usersQuery).catch(error => {
        errorEmitter.emit('permission-error', new FirestorePermissionError({
            path: 'users',
            operation: 'list'
        }));
        throw error; // Re-throw to be caught by the calling function
    });
    const userProfiles = usersSnapshot.docs.map(
      (d) => ({ ...d.data(), id: d.id } as UserProfile)
    );

    const leaderboardData = await Promise.all(
      userProfiles.map(async (profile) => {
        const gamificationRef = doc(firestore, 'gamification', profile.id);
        const gamificationSnap = await getDoc(gamificationRef).catch(error => {
             errorEmitter.emit('permission-error', new FirestorePermissionError({
                path: `gamification/${profile.id}`,
                operation: 'get'
            }));
            // Return a default object so Promise.all doesn't fail completely
            return null;
        });

        const gamificationData = gamificationSnap?.exists()
          ? (gamificationSnap.data() as Gamification)
          : { points: 0 };

        return {
          id: profile.id,
          name: profile.name,
          photoURL: profile.photoURL,
          points: gamificationData.points,
          isCurrentUser: currentUserId === profile.id,
        };
      })
    );

    return leaderboardData
      .filter(p => p !== null) // Filter out any entries that failed to fetch
      .sort((a, b) => b.points - a.points)
      .slice(0, 10)
      .map((player, index) => ({
        ...player,
        rank: index + 1,
      }));
}

export default function LeaderboardPage() {
  const { user } = useAuth();
  const firestore = useFirestore();
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchLeaderboard() {
      if (!firestore || !user) return;

      setIsLoading(true);
      try {
        const data = await fetchLeaderboardData(firestore, user.uid);
        setLeaderboard(data);
      } catch (error) {
        // The error is already emitted, but we can log it for local debugging if needed.
        // We don't set an error state here because the global listener will handle it.
        console.error('Failed to fetch leaderboard, a permission error was likely thrown globally.');
      } finally {
        setIsLoading(false);
      }
    }

    fetchLeaderboard();
  }, [firestore, user]);

  if (isLoading) {
    return <LeaderboardSkeleton />;
  }

  if (!leaderboard || leaderboard.length === 0) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight flex items-center gap-2">
            <Trophy className="text-yellow-500 h-8 w-8" />
            Leaderboard
          </h1>
          <p className="text-muted-foreground">
            See how you rank against other learners.
          </p>
        </div>
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground">
              The leaderboard is empty. Start learning to get on the board!
            </p>
          </CardContent>
        </Card>
      </div>
    );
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
          <Trophy className="text-yellow-500 h-8 w-8" />
          Leaderboard
        </h1>
        <p className="text-muted-foreground">
          See how you rank against other learners.
        </p>
      </div>
      <Card>
        <CardContent className="p-0">
          <ul className="divide-y">
            {leaderboard.map((player, index) => (
              <motion.li
                key={player.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={cn(
                  'p-4 flex items-center justify-between gap-4',
                  player.isCurrentUser && 'bg-primary/10'
                )}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={cn(
                      'font-bold text-lg w-8 h-8 flex items-center justify-center rounded-full',
                      getRankColor(player.rank)
                    )}
                  >
                    {player.rank}
                  </span>
                  <Image
                    src={
                      player.photoURL ||
                      `https://picsum.photos/seed/${player.id}/100/100`
                    }
                    alt={player.name}
                    width={40}
                    height={40}
                    className="rounded-full"
                    data-ai-hint="profile avatar"
                  />
                  <span className="font-semibold">{player.name}</span>
                </div>
                <span className="font-bold text-primary">
                  {player.points} XP
                </span>
              </motion.li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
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
  );
}
