'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import type { User } from 'firebase/auth';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Welcome({ user }: { user: User }) {
  return (
    <motion.div 
        className="text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
    >
        <Card className="p-8">
            <CardContent className="p-0">
                <h1 className="text-3xl font-bold font-headline mb-4">
                    Welcome, {user.displayName}!
                </h1>
                <p className="text-muted-foreground text-lg mb-8">
                    You're all set up. Let's start your language learning journey.
                </p>
                <Button size="lg" asChild>
                    <Link href="/dashboard">
                        Go to Dashboard <ArrowRight className="ml-2" />
                    </Link>
                </Button>
            </CardContent>
        </Card>
    </motion.div>
  );
}
