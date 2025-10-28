'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

const motivations = [
  'To connect with my culture',
  'For family and friends',
  'For travel',
  'For fun',
  'For school or career',
];

type MotivationProps = {
  onNext: (data: { motivation: string[] }) => void;
};

export default function Motivation({ onNext }: MotivationProps) {
  const [selected, setSelected] = useState<string[]>([]);

  const handleToggle = (motivation: string) => {
    setSelected((prev) =>
      prev.includes(motivation)
        ? prev.filter((item) => item !== motivation)
        : [...prev, motivation]
    );
  };

  return (
    <div className="text-center">
      <h1 className="text-2xl font-bold font-headline mb-8">
        Why do you want to learn this language?
      </h1>
      <div className="space-y-4 text-left">
        {motivations.map((motivation) => (
          <div
            key={motivation}
            className="flex items-center space-x-3 p-4 border-2 rounded-xl hover:bg-primary/10 data-[state=checked]:border-primary cursor-pointer"
            data-state={selected.includes(motivation) ? 'checked' : 'unchecked'}
            onClick={() => handleToggle(motivation)}
          >
            <Checkbox
              id={motivation}
              checked={selected.includes(motivation)}
              className="h-6 w-6"
            />
            <Label htmlFor={motivation} className="text-lg w-full cursor-pointer">
              {motivation}
            </Label>
          </div>
        ))}
      </div>
      <Button
        className="mt-8 w-full"
        onClick={() => onNext({ motivation: selected })}
        disabled={selected.length === 0}
      >
        Continue
      </Button>
    </div>
  );
}
