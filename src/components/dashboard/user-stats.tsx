'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Flame, Star, Trophy } from 'lucide-react';

type UserStatsProps = {
    points: number;
    streak: number;
    level: string;
}

export default function UserStats({ points, streak, level }: UserStatsProps) {
  const stats = [
    {
      icon: Star,
      value: points,
      label: 'Total Points',
      color: 'text-yellow-500',
    },
    {
      icon: Flame,
      value: streak,
      label: 'Day Streak',
      color: 'text-red-500',
    },
    {
      icon: Trophy,
      value: level,
      label: 'Current Level',
      color: 'text-green-500',
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
            <stat.icon className={`h-4 w-4 text-muted-foreground ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold capitalize">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
