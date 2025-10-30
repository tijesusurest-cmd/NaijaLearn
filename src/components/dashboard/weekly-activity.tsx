'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartTooltip, ChartTooltipContent, ChartConfig, ChartContainer } from '@/components/ui/chart';
import { useMemo } from 'react';
import { useAuth } from '@/hooks/use-auth';

type WeeklyActivityProps = {
    dailyGoal: string;
};

const goalToXp: Record<string, number> = {
    'casual': 50,
    'regular': 100,
    'serious': 200,
    'intense': 300
};

const chartConfig = {
  xp: {
    label: "XP",
    color: "hsl(var(--primary))",
  },
  goal: {
    label: "Goal",
    color: "hsl(var(--accent))",
  }
} satisfies ChartConfig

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

export default function WeeklyActivity({ dailyGoal }: WeeklyActivityProps) {
    const { user } = useAuth();
    
    const dailyXpGoal = goalToXp[dailyGoal] || 100;

    const chartData = useMemo(() => {
        const today = new Date();
        const data = [];
        
        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(today.getDate() - i);
            const day = date.toLocaleDateString('en-US', { weekday: 'short' });
            
            const dayOfYear = Math.floor((date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / 86400000);
            const random = seededRandom(dayOfYear * (user?.uid.charCodeAt(0) || 1));
            
            const fluctuation = (random() - 0.5) * dailyXpGoal;
            const xp = Math.max(0, Math.floor(dailyXpGoal + fluctuation + (i === 0 ? 10 : 0))); // Add small boost for today
            
            data.push({ day, xp, goal: dailyXpGoal });
        }
        return data;
    }, [user?.uid, dailyXpGoal]);

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Weekly Activity</CardTitle>
                <CardDescription>Your daily XP goal is {dailyXpGoal} XP. Here's how you've done this week.</CardDescription>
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
                             <ReferenceLine y={dailyXpGoal} stroke="hsl(var(--accent))" strokeDasharray="3 3" />
                            <Bar dataKey="xp" fill="var(--color-xp)" radius={8} />
                        </BarChart>
                    </ResponsiveContainer>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}
