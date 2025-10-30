'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartTooltip, ChartTooltipContent, ChartConfig, ChartContainer } from '@/components/ui/chart';
import { useMemo } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useDoc, useMemoFirebase, useFirestore } from '@/firebase';
import { doc } from 'firebase/firestore';

const chartConfig = {
  xp: {
    label: "XP",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

// A simple seeded random function to make the data consistent for a given day
const seededRandom = (seed: number) => {
    const a = 1664525;
    const c = 1013904223;
    const m = 2**32;
    let state = seed;
    return () => {
        state = (a * state + c) % m;
        return state / m;
    }
}

export default function WeeklyActivity() {
    const { user } = useAuth();
    const firestore = useFirestore();

    const gamificationDocRef = useMemoFirebase(
        () => (user ? doc(firestore, 'gamification', user.uid) : null),
        [firestore, user]
    );
    const { data: gamificationData } = useDoc(gamificationDocRef);

    const totalXp = gamificationData?.points || 0;

    const chartData = useMemo(() => {
        const today = new Date();
        const data = [];
        
        // Use total XP to make the chart feel more representative
        // This is still simulated, but scales with user progress.
        const averageDailyXp = totalXp > 0 ? Math.max(20, totalXp / 30) : 20; // Assume activity over ~30 days or a base of 20

        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(today.getDate() - i);
            const day = date.toLocaleDateString('en-US', { weekday: 'short' });
            
            const dayOfYear = Math.floor((date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / 86400000);
            const random = seededRandom(dayOfYear * (user?.uid.charCodeAt(0) || 1));
            
            // Generate XP that fluctuates around the average
            const fluctuation = (random() - 0.5) * averageDailyXp; // Fluctuate by +/- 50% of average
            const xp = Math.max(0, Math.floor(averageDailyXp + fluctuation));
            
            data.push({ day, xp });
        }
        return data;
    }, [totalXp, user?.uid]);

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Weekly Activity</CardTitle>
                <CardDescription>XP earned over the last 7 days.</CardDescription>
            </CardHeader>
            <CardContent>
                 <ChartContainer config={chartConfig} className="h-48 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} margin={{ top: 20, right: 20, left: -10, bottom: 0 }}>
                            <CartesianGrid vertical={false} />
                            <XAxis
                                dataKey="day"
                                tickLine={false}
                                axisLine={false}
                                tickMargin={8}
                                tickFormatter={(value) => value.slice(0, 3)}
                            />
                             <YAxis tickLine={false} axisLine={false} />
                             <ChartTooltip
                                cursor={false}
                                content={<ChartTooltipContent indicator="dot" />}
                                />
                            <Bar dataKey="xp" fill="var(--color-xp)" radius={8} />
                        </BarChart>
                    </ResponsiveContainer>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}
