'use client';
import PronunciationPractice from "@/components/practice/pronunciation-practice";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mic, Headphones, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function PracticePage() {

    return (
        <div className="space-y-8">
             <div>
                <h1 className="text-3xl font-bold font-headline tracking-tight flex items-center gap-2">
                    <Mic className="h-8 w-8 text-primary"/>
                    Practice
                </h1>
                <p className="text-muted-foreground">Hone your speaking skills with AI-powered feedback and native examples.</p>
            </div>
            
            <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Headphones className="h-6 w-6 text-accent"/>
                        Listen to Native Speakers
                    </CardTitle>
                    <CardDescription>Improve your listening and pronunciation by hearing authentic Yoruba audio clips.</CardDescription>
                </CardHeader>
                <CardContent>
                     <Button asChild>
                        <Link href="/practice/native-examples">
                           Browse Native Examples <ArrowRight className="ml-2 h-4 w-4"/>
                        </Link>
                    </Button>
                </CardContent>
            </Card>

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
