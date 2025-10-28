'use client';
import { Button } from '@/components/ui/button';

const levels = [
  { id: 'beginner', title: "I'm a complete beginner", description: 'Starting from scratch.' },
  { id: 'intermediate', title: 'I know a few words', description: 'You know some basics.' },
  { id: 'advanced', title: 'I can hold simple conversations', description: "You're ready to advance." },
];

type ProficiencyLevelProps = {
  onNext: (data: { level: string }) => void;
};

export default function ProficiencyLevel({ onNext }: ProficiencyLevelProps) {
  return (
    <div className="text-center">
      <h1 className="text-2xl font-bold font-headline mb-8">
        How much of this language do you already know?
      </h1>
      <div className="space-y-4">
        {levels.map((level) => (
          <Button
            key={level.id}
            variant="outline"
            className="h-auto p-6 w-full flex flex-col items-start border-2 rounded-xl text-left hover:bg-primary/10 hover:border-primary"
            onClick={() => onNext({ level: level.id })}
          >
            <span className="font-semibold text-lg">{level.title}</span>
            <span className="text-muted-foreground">{level.description}</span>
          </Button>
        ))}
      </div>
    </div>
  );
}
