'use client';

import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { languages } from '@/lib/data';
import { ChevronDown } from 'lucide-react';
import { doc, updateDoc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import { updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';

type LanguageSwitcherProps = {
  userId: string;
  currentLanguageId: string;
};

export default function LanguageSwitcher({
  userId,
  currentLanguageId,
}: LanguageSwitcherProps) {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [selectedLanguage, setSelectedLanguage] = useState(currentLanguageId);

  const handleLanguageChange = async (newLanguageId: string) => {
    if (newLanguageId === selectedLanguage) return;
    
    setSelectedLanguage(newLanguageId);
    
    const userRef = doc(firestore, 'users', userId);

    try {
        updateDocumentNonBlocking(userRef, { selectedLanguage: newLanguageId });
      toast({
        title: 'Language Updated',
        description: `Your learning language has been switched to ${languages.find(l => l.id === newLanguageId)?.name}.`,
      });
    } catch (error) {
      console.error('Error updating language:', error);
      toast({
        variant: 'destructive',
        title: 'Update Failed',
        description: 'Could not switch your language. Please try again.',
      });
      // Revert optimistic update
      setSelectedLanguage(currentLanguageId);
    }
  };
  
  const currentLanguage = languages.find(l => l.id === selectedLanguage);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
           {currentLanguage && (
                <span className="text-2xl mr-2">{currentLanguage.flag}</span>
           )}
          <span>{currentLanguage?.name || 'Select Language'}</span>
          <ChevronDown className="ml-2 h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuRadioGroup
          value={selectedLanguage}
          onValueChange={handleLanguageChange}
        >
          {languages.map((language) => (
            <DropdownMenuRadioItem key={language.id} value={language.id}>
              <span className="text-2xl mr-2">{language.flag}</span>
              {language.name}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
