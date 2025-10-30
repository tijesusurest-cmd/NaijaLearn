
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Volume2 } from 'lucide-react';
import Logo from '@/components/logo';
import Link from 'next/link';

async function translateText(text: string, sourceLang: string): Promise<string> {
    if (sourceLang === 'en') {
        return text;
    }
    try {
        const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=en&dt=t&q=${encodeURIComponent(text)}`;
        const response = await fetch(url);
        const json = await response.json();
        const translatedText = json[0].map((x: [string]) => x[0]).join('');
        return translatedText;
    } catch (error) {
        console.error("Translation failed:", error);
        // Fallback to original text if translation fails
        return text;
    }
}


export default function SpeakAndTranslatePage() {
  const [text, setText] = useState('Hola mundo');
  const [language, setLanguage] = useState('es');
  const [isLoading, setIsLoading] = useState(false);

  const handleSpeak = async () => {
    const original = text.trim();
    if (!original) return;

    setIsLoading(true);
    
    try {
      const targetText = await translateText(original, language);
      speak(targetText);
    } catch (e) {
        console.error(e);
        // If translation fails, try speaking original text
        speak(original);
    } finally {
        setIsLoading(false);
    }
  };

  function speak(textToSpeak: string) {
    if (typeof window.speechSynthesis === 'undefined') {
        alert('Text-to-speech is not supported in your browser.');
        return;
    }
    const utter = new SpeechSynthesisUtterance(textToSpeak);
    utter.lang = 'en-US';
    utter.rate = 1;
    utter.onend = () => setIsLoading(false);
    utter.onerror = () => {
        setIsLoading(false);
        alert("An error occurred during speech synthesis.");
    };
    speechSynthesis.speak(utter);
  }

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
            </CardContent>
        </Card>
        <footer className="absolute bottom-4 text-center text-sm text-muted-foreground">
           Built with Next.js. Return to the original app <Link href="/dashboard" className="underline">here</Link>.
        </footer>
    </div>
  );
}
