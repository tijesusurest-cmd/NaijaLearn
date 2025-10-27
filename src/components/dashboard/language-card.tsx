import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import type { Language } from '@/lib/types';
import { ArrowRight } from 'lucide-react';

type LanguageCardProps = {
  language: Language;
  progress: number;
  isActive: boolean;
};

export default function LanguageCard({ language, progress, isActive }: LanguageCardProps) {
  return (
    <Card className="flex flex-col hover:shadow-lg transition-shadow">
      <CardHeader className="p-0">
        <Image
          src={language.imageUrl}
          alt={language.name}
          width={400}
          height={200}
          className="rounded-t-lg object-cover aspect-[2/1]"
          data-ai-hint={`${language.name} symbol`}
        />
      </CardHeader>
      <CardContent className="flex-grow p-4">
        <CardTitle className="font-headline text-2xl">{language.name}</CardTitle>
        <p className="text-sm text-muted-foreground mt-1">{language.description}</p>
        
        {isActive && (
            <div className="mt-4">
                <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>Progress</span>
                    <span>{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
            </div>
        )}
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full">
          <Link href={isActive ? "/dashboard" : `/language/${language.id}`}>
            {isActive ? 'Continue Learning' : 'Start Learning'} <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
