'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import { ArrowRight, BookOpen, Mic, Star } from 'lucide-react';
import Logo from '@/components/logo';
import { languages } from '@/lib/data';
import { useUser } from '@/firebase';

export default function Home() {
  const { user, isUserLoading } = useUser();

  const getStartedLink = user ? '/dashboard' : '/signup';
  const loginLink = user ? '/dashboard' : '/login';
  const loginText = user ? 'Dashboard' : 'Login';


  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Logo />
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href={loginLink}>{loginText}</Link>
          </Button>
          <Button asChild>
            <Link href={getStartedLink}>Get Started</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-grow">
        <section className="text-center py-20 lg:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight">
              Unlock the Richness of Nigerian Languages
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
              NaijaLang is your AI-powered guide to mastering Yoruba, Igbo, and Hausa. Start your journey today!
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button size="lg" asChild>
                <Link href={getStartedLink}>
                  Start Learning for Free <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-headline text-3xl font-bold text-center mb-12">
              Explore Our Languages
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {languages.map((lang) => (
                <Card key={lang.id} className="flex flex-col overflow-hidden hover:shadow-xl transition-shadow duration-300">
                   <Image
                      src={lang.imageUrl}
                      alt={`${lang.name} flag`}
                      width={600}
                      height={400}
                      className="w-full h-48 object-cover"
                      data-ai-hint={`${lang.name} symbol`}
                    />
                  <CardHeader>
                    <CardTitle className="font-headline text-2xl font-semibold">{lang.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <CardDescription>{lang.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-headline text-3xl font-bold text-center mb-12">
              Why Choose NaijaLang?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="p-4">
                 <div className="flex justify-center mb-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                        <Mic className="h-8 w-8 text-primary" />
                    </div>
                </div>
                <h3 className="font-headline text-xl font-semibold">AI-Powered Feedback</h3>
                <p className="mt-2 text-muted-foreground">Perfect your pronunciation with instant, intelligent analysis of your speech.</p>
              </div>
              <div className="p-4">
                 <div className="flex justify-center mb-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                        <Star className="h-8 w-8 text-primary" />
                    </div>
                </div>
                <h3 className="font-headline text-xl font-semibold">Gamified Experience</h3>
                <p className="mt-2 text-muted-foreground">Earn points, unlock badges, and climb the leaderboard as you learn.</p>
              </div>
              <div className="p-4">
                 <div className="flex justify-center mb-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                        <BookOpen className="h-8 w-8 text-primary" />
                    </div>
                </div>
                <h3 className="font-headline text-xl font-semibold">Personalized Paths</h3>
                <p className="mt-2 text-muted-foreground">Get lesson recommendations tailored just for you, based on your progress.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-foreground text-primary-foreground py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Logo light />
          <p className="mt-4 text-sm text-muted-foreground">&copy; {new Date().getFullYear()} NaijaLang. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
