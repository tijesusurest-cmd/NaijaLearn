
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Volume2 } from 'lucide-react';
import Logo from '@/components/logo';
import Link from 'next/link';


export default function SpeakAndTranslatePage() {
  const [text, setText] = useState('Hola mundo');
  const [language, setLanguage] = useState('es');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSpeak = async () => {
    const original = text.trim();
    if (!original) return;

    setIsLoading(true);
    setError(null);
    
    // Function to handle speech synthesis
    const speak = (textToSpeak: string) => {
        if (typeof window.speechSynthesis === 'undefined') {
            setError('Text-to-speech is not supported in your browser.');
            setIsLoading(false);
            return;
        }
        const utter = new SpeechSynthesisUtterance(textToSpeak);
        utter.lang = 'en-US';
        utter.rate = 1;
        utter.onend = () => setIsLoading(false);
        utter.onerror = () => {
            setError("An error occurred during speech synthesis.");
            setIsLoading(false);
        };
        speechSynthesis.speak(utter);
    }
    
    if (language === 'en') {
        speak(original);
    } else {
        try {
            const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${language}&tl=en&dt=t&q=${encodeURIComponent(original)}`;
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error('Translation request failed');
            }
            const json = await response.json();
            const translatedText = json[0].map((x: [string]) => x[0]).join('');
            speak(translatedText);
        } catch (fetchError) {
            console.error("Translation failed:", fetchError);
            setError("Could not translate the text. Speaking the original text instead.");
            // Fallback to speaking original text if translation fails
            speak(original);
        }
    }
  };

  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-gray-50 dark:bg-background p-4">
        <div className="absolute top-8 left-8">
            <Logo />
        </div>
        <Card className="w-full max-w-lg">
            <CardHeader>
                <CardTitle>Free Speak & Translate</CardTitle>
                <CardDescription>Type text → pick language → Speak</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <Textarea
                    id="txt"
                    rows={3}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Enter text to speak or translate"
                />
                <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a language" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="es">Spanish → English</SelectItem>
                        <SelectItem value="fr">French → English</SelectItem>
                        <SelectItem value="en">English (no translate)</SelectItem>
                    </SelectContent>
                </Select>

                <Button onClick={handleSpeak} disabled={isLoading} className="w-full">
                    {isLoading ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                        <Volume2 className="mr-2 h-4 w-4" />
                    )}
                    Speak
                </Button>
                {error && <p className="text-sm text-destructive mt-2">{error}</p>}
            </CardContent>
        </Card>
        <footer className="absolute bottom-4 text-center text-sm text-muted-foreground">
           Return to the NaijaLearn app <Link href="/dashboard" className="underline">here</Link>.
        </footer>
    </div>
  );
}
