import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { badges, user } from "@/lib/data";
import { placeholderImages } from "@/lib/placeholder-images.json";
import { Flame, Star, Trophy, CheckCircle, Edit } from "lucide-react";
import Image from "next/image";

export default function ProfilePage() {
    const userInitials = user.profile.name.split(' ').map(n => n[0]).join('');
    const userBadges = badges.filter(b => user.achievements.badgesEarned.includes(b.id));

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline tracking-tight">Your Profile</h1>
                <p className="text-muted-foreground">Manage your account and track your achievements.</p>
            </div>
            
            <Card>
                <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <Avatar className="h-20 w-20">
                            <AvatarImage src={user.profile.photoURL} />
                            <AvatarFallback className="text-3xl">{userInitials}</AvatarFallback>
                        </Avatar>
                        <div>
                            <CardTitle className="text-2xl font-headline">{user.profile.name}</CardTitle>
                            <CardDescription>{user.profile.email}</CardDescription>
                        </div>
                    </div>
                    <Button variant="outline"><Edit className="mr-2 h-4 w-4"/> Edit Profile</Button>
                </CardHeader>
                <CardContent>
                    <Separator className="my-4"/>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        <div>
                            <div className="text-2xl font-bold">{user.progress.totalPoints}</div>
                            <div className="text-xs text-muted-foreground">Total Points</div>
                        </div>
                        <div>
                            <div className="text-2xl font-bold">{user.progress.streak}</div>
                            <div className="text-xs text-muted-foreground">Day Streak</div>
                        </div>
                         <div>
                            <div className="text-2xl font-bold">{user.progress.lessonsCompleted.length}</div>
                            <div className="text-xs text-muted-foreground">Lessons Completed</div>
                        </div>
                        <div>
                            <div className="text-2xl font-bold capitalize">{user.profile.level}</div>
                            <div className="text-xs text-muted-foreground">Level</div>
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
                            {userBadges.map(badge => (
                                <div key={badge.id} className="flex flex-col items-center text-center gap-2">
                                     <Image src={badge.icon} alt={badge.name} width={80} height={80} className="rounded-full border-4 border-accent" data-ai-hint="award badge"/>
                                    <h3 className="font-semibold text-sm">{badge.name}</h3>
                                    <p className="text-xs text-muted-foreground">{badge.description}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-muted-foreground text-center py-8">You haven't earned any badges yet. Keep learning!</p>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
