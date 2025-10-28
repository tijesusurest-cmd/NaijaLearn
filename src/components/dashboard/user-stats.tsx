'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Flame, Star } from 'lucide-react';
import { motion } from 'framer-motion';

type UserStatsProps = {
    points: number;
    streak: number;
}

export default function UserStats({ points, streak }: UserStatsProps) {
  const stats = [
    {
      icon: Star,
      value: points,
      label: 'Total XP',
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10'
    },
    {
      icon: Flame,
      value: streak,
      label: 'Day Streak',
      color: 'text-red-500',
      bgColor: 'bg-red-500/10'
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {stats.map((stat, index) => (
         <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                    <div className={`p-1.5 rounded-full ${stat.bgColor}`}>
                        <stat.icon className={`h-4 w-4 ${stat.color}`} />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                </CardContent>
            </Card>
        </motion.div>
      ))}
    </div>
  );
}
