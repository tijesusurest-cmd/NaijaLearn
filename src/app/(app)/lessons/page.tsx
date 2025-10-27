import { lessons } from "@/lib/data";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock } from "lucide-react";

export default function LessonsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline tracking-tight">All Lessons</h1>
                <p className="text-muted-foreground">Browse all available lessons and start learning.</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {lessons.map(lesson => (
                    <Card key={lesson.id} className="flex flex-col">
                        <CardHeader>
                             {lesson.content.imageUrl && (
                                <Image
                                    src={lesson.content.imageUrl}
                                    alt={lesson.title}
                                    width={400}
                                    height={200}
                                    className="rounded-lg object-cover aspect-video mb-4"
                                    data-ai-hint="people learning"
                                />
                            )}
                            <CardTitle className="font-headline text-2xl">{lesson.title}</CardTitle>
                             <CardDescription className="flex items-center gap-4 pt-2">
                                <span className="capitalize px-2 py-1 bg-secondary text-secondary-foreground rounded-md text-xs font-medium">{lesson.difficulty}</span>
                                <span className="flex items-center gap-1.5 text-xs"><Clock className="h-3 w-3" /> {lesson.duration} min</span>
                             </CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow">
                           <p className="text-sm text-muted-foreground">{lesson.description}</p>
                        </CardContent>
                        <CardFooter>
                            <Button asChild className="w-full">
                                <Link href={`/lessons/${lesson.id}`}>Start Lesson <ArrowRight className="ml-2 h-4 w-4" /></Link>
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    )
}
