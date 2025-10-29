'use client';
import { Button } from '@/components/ui/button';
import { languages } from '@/lib/data';
import Image from 'next/image';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { useState } from 'react';

type LanguageSelectionProps = {
  onNext: (data: { language: string }) => void;
};

export default function LanguageSelection({ onNext }: LanguageSelectionProps) {
  const [openCollapsible, setOpenCollapsible] = useState<string | null>(null);

  return (
    <div className="text-center">
      <h1 className="text-2xl font-bold font-headline mb-8">
        What language would you like to learn?
      </h1>
      <div className="grid grid-cols-1 gap-4">
        {languages.map((lang) => (
          <Collapsible
            key={lang.id}
            open={openCollapsible === lang.id}
            onOpenChange={(isOpen) =>
              setOpenCollapsible(isOpen ? lang.id : null)
            }
            className="rounded-xl border-2 data-[state=open]:border-primary"
          >
            <div
              onMouseEnter={() => setOpenCollapsible(lang.id)}
              onMouseLeave={() => setOpenCollapsible(null)}
            >
              <CollapsibleTrigger asChild>
                <div className="p-4 flex items-start justify-start gap-4 text-left cursor-pointer hover:bg-primary/10 w-full">
                  <Image
                    src={lang.imageUrl}
                    alt={lang.name}
                    width={60}
                    height={40}
                    className="rounded-md object-cover"
                    data-ai-hint={`${lang.name} symbol`}
                  />
                  <div className="flex flex-col">
                    <span className="font-semibold">{lang.name}</span>
                    <p className="text-sm text-muted-foreground">
                      Spoken by over {lang.id === 'hausa' ? '80' : lang.id === 'yoruba' ? '50' : '20'} million people.
                    </p>
                  </div>
                </div>
              </CollapsibleTrigger>
              <CollapsibleContent className="p-4 pt-0">
                <p className="text-sm text-muted-foreground text-left">
                  {lang.description}
                </p>
                <Button
                  className="mt-4 w-full"
                  onClick={() => onNext({ language: lang.id })}
                >
                  Learn {lang.name}
                </Button>
              </CollapsibleContent>
            </div>
          </Collapsible>
        ))}
      </div>
    </div>
  );
}
