'use client';
import PronunciationPractice from "@/components/practice/pronunciation-practice";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mic } from "lucide-react";

export default function PracticePage() {

    return (
        <div className="space-y-8">
             <div>
                <h1 className="text-3xl font-bold font-headline tracking-tight flex items-center gap-2">
                    <Mic className="h-8 w-8 text-primary"/>
                    Pronunciation Practice
                </h1>
                <p className="text-muted-foreground">Hone your speaking skills with AI-powered feedback.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Practice a Phrase</CardTitle>
                    <CardDescription>Record yourself saying the phrase below and get instant feedback on your pronunciation.</CardDescription>
                </CardHeader>
                <CardContent>
                    <PronunciationPractice />
                </CardContent>
            </Card>
        </div>
    )
}
