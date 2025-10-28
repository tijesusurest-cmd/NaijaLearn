'use client';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';

const goals = [
  { id: 'casual', title: 'Casual', description: '5 mins/day' },
  { id: 'regular', title: 'Regular', description: '10 mins/day' },
  { id: 'serious', title: 'Serious', description: '20 mins/day' },
  { id: 'intense', title: 'Intense', description: '30+ mins/day' },
];

type GoalSettingProps = {
  onNext: (data: { dailyGoal: string }) => void;
  isSaving: boolean;
};

export default function GoalSetting({ onNext, isSaving }: GoalSettingProps) {
    const [selected, setSelected] = useState('');

  return (
    <div className="text-center">
      <h1 className="text-2xl font-bold font-headline mb-8">
        Set your daily goal
      </h1>
       <div className="space-y-4">
        {goals.map((goal) => (
          <Button
            key={goal.id}
            variant={selected === goal.id ? "default" : "outline"}
            className="h-auto p-6 w-full flex flex-col items-start border-2 rounded-xl text-left"
            onClick={() => setSelected(goal.id)}
          >
            <span className="font-semibold text-lg">{goal.title}</span>
            <span className={cn(selected !== goal.id && "text-muted-foreground")}>{goal.description}</span>
          </Button>
        ))}
      </div>
      <Button
        className="mt-8 w-full"
        onClick={() => onNext({ dailyGoal: selected })}
        disabled={!selected || isSaving}
      >
        {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Finish Setup
      </Button>
    </div>
  );
}

// cn function needs to be available in this file scope. 
// Assuming it exists in a utils file like this.
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
