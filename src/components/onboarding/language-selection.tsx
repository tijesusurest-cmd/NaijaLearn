'use client';
import { Button } from '@/components/ui/button';
import { languages } from '@/lib/data';
import Image from 'next/image';

type LanguageSelectionProps = {
  onNext: (data: { language: string }) => void;
};

export default function LanguageSelection({ onNext }: LanguageSelectionProps) {
  return (
    <div className="text-center">
      <h1 className="text-2xl font-bold font-headline mb-8">
        What language would you like to learn?
      </h1>
      <div className="grid grid-cols-1 gap-4">
        {languages.map((lang) => (
          <Button
            key={lang.id}
            variant="outline"
            className="h-auto p-6 flex items-center justify-start gap-4 border-2 rounded-xl text-lg hover:bg-primary/10 hover:border-primary"
            onClick={() => onNext({ language: lang.id })}
          >
            <Image
              src={lang.imageUrl}
              alt={lang.name}
              width={60}
              height={40}
              className="rounded-md object-cover"
              data-ai-hint={`${lang.name} symbol`}
            />
            <span className="font-semibold">{lang.name}</span>
          </Button>
        ))}
      </div>
    </div>
  );
}
