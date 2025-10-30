'use client';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { badges as allBadges } from '@/lib/data';
import { Edit } from 'lucide-react';
import Image from 'next/image';
import { useDoc, useMemoFirebase, useFirestore } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { useAuth } from '@/hooks/use-auth';

export default function ProfilePage() {
  const { user, loading: isUserLoading } = useAuth();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'users', user.uid) : null),
    [firestore, user]
  );
  const { data: userData, isLoading: isUserDocLoading } = useDoc(userDocRef);

  const gamificationDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'gamification', user.uid) : null),
    [firestore, user]
  );
  const { data: gamificationData, isLoading: isGamificationLoading } = useDoc(gamificationDocRef);

  const userProgressDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'userProgress', user.uid) : null),
    [firestore, user]
  );
  const { data: userProgressData, isLoading: isProgressLoading } = useDoc(userProgressDocRef);

  if (isUserLoading || isUserDocLoading || isGamificationLoading || isProgressLoading) {
    return <ProfileSkeleton />;
  }

  if (!user || !userData || !gamificationData || !userProgressData) {
    return <div>Could not load user profile.</div>;
  }

  const userInitials =
    user.displayName?.split(' ').map((n) => n[0]).join('') || user.email?.charAt(0).toUpperCase() || 'U';
  const userBadges = allBadges.filter((b) =>
    gamificationData.badges?.includes(b.id)
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Your Profile
        </h1>
        <p className="text-muted-foreground">
          Manage your account and track your achievements.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src={user.photoURL || undefined} />
              <AvatarFallback className="text-3xl">{userInitials}</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-2xl font-headline">
                {user.displayName}
              </CardTitle>
              <CardDescription>{user.email}</CardDescription>
            </div>
          </div>
          <Button variant="outline" disabled>
            <Edit className="mr-2 h-4 w-4" /> Edit Profile
          </Button>
        </CardHeader>
        <CardContent>
          <Separator className="my-4" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold">{gamificationData.points}</div>
              <div className="text-xs text-muted-foreground">Total XP</div>
            </div>
            <div>
              <div className="text-2xl font-bold">{gamificationData.streaks}</div>
              <div className="text-xs text-muted-foreground">Day Streak</div>
            </div>
            <div>
              <div className="text-2xl font-bold">
                {userProgressData.completedLessons?.length || 0}
              </div>
              <div className="text-xs text-muted-foreground">
                Lessons Completed
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold">{userProgressData.hearts || 5}</div>
              <div className="text-xs text-muted-foreground">Hearts</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Your Badges</CardTitle>
          <CardDescription>Celebrate your learning milestones.</CardDescription>
        </CardHeader>
        <CardContent>
          {userBadges.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {userBadges.map((badge) => (
                <div
                  key={badge.id}
                  className="flex flex-col items-center text-center gap-2"
                >
                  <Image
                    src={badge.icon}
                    alt={badge.name}
                    width={80}
                    height={80}
                    className="rounded-full border-4 border-accent"
                    data-ai-hint="award badge"
                  />
                  <h3 className="font-semibold text-sm">{badge.name}</h3>
                  <p className="text-xs text-muted-foreground">
                    {badge.description}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">
              You haven't earned any badges yet. Keep learning!
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function ProfileSkeleton() {
    return (
        <div className="space-y-8">
             <div>
                <Skeleton className="h-10 w-1/3 mb-2"/>
                <Skeleton className="h-6 w-1/2"/>
            </div>
             <Card>
                <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <Skeleton className="h-20 w-20 rounded-full" />
                        <div className="space-y-2">
                           <Skeleton className="h-8 w-48" />
                           <Skeleton className="h-5 w-64" />
                        </div>
                    </div>
                    <Skeleton className="h-10 w-32"/>
                </CardHeader>
                <CardContent>
                    <Separator className="my-4"/>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                       <Skeleton className="h-12 w-full" />
                       <Skeleton className="h-12 w-full" />
                       <Skeleton className="h-12 w-full" />
                       <Skeleton className="h-12 w-full" />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <Skeleton className="h-8 w-40 mb-2"/>
                    <Skeleton className="h-5 w-56"/>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                        <Skeleton className="h-32 w-full"/>
                        <Skeleton className="h-32 w-full"/>
                        <Skeleton className="h-32 w-full"/>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
