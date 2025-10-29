'use client';
import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import LanguageSelection from '@/components/onboarding/language-selection';
import Motivation from '@/components/onboarding/motivation';
import ProficiencyLevel from '@/components/onboarding/proficiency-level';
import GoalSetting from '@/components/onboarding/goal-setting';
import Welcome from '@/components/onboarding/welcome';
import { useToast } from '@/hooks/use-toast';
import Logo from '@/components/logo';

const totalSteps = 5;

export default function OnboardingPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    language: '',
    motivation: [] as string[],
    level: '',
    dailyGoal: '',
  });

  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin" />
      </div>
    );
  }

  const handleNext = (data: Partial<typeof formData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
    setStep((prev) => prev + 1);
  };

  const handleFinish = async (data: Partial<typeof formData>) => {
    const finalData = { ...formData, ...data };
    setFormData(finalData);
    setIsSaving(true);
    
    if (user && firestore) {
      const userRef = doc(firestore, 'users', user.uid);
      const userCourseRef = doc(firestore, 'userCourses', user.uid);

      try {
        // Save preferences to the user's document
        await setDoc(userRef, {
            selectedLanguage: finalData.language,
            level: finalData.level,
            preferences: {
              motivation: finalData.motivation,
              dailyGoal: finalData.dailyGoal,
            }
        }, { merge: true });

        // Create the user's course path
        await setDoc(userCourseRef, {
            language: finalData.language,
            pathLevel: finalData.level === 'beginner' ? 1 : (finalData.level === 'intermediate' ? 2 : 3),
            recommendedSkills: ['greetings', 'family', 'numbers'], // Mock data for now
            startingSkill: 'greetings'
        }, { merge: true });

        setStep(step + 1); // Move to welcome screen
      } catch (error: any) {
        console.error('Failed to save onboarding data:', error);
        toast({
            variant: 'destructive',
            title: 'Onboarding Failed',
            description: 'Could not save your preferences. Please try again.',
        });
      } finally {
        setIsSaving(false);
      }
    }
  };


  const progress = (step / totalSteps) * 100;

  const renderStep = () => {
    switch (step) {
      case 1:
        return <LanguageSelection onNext={handleNext} />;
      case 2:
        return <Motivation onNext={handleNext} />;
      case 3:
        return <ProficiencyLevel onNext={handleNext} />;
      case 4:
        return <GoalSetting onNext={handleFinish} isSaving={isSaving} />;
      case 5:
        return <Welcome user={user} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background p-4">
      <div className="absolute top-8 left-8 group">
        <Logo expandOnHover={true} />
      </div>
      <div className="flex flex-1 items-center justify-center">
        <div className="w-full max-w-lg">
          {step < totalSteps && (
            <div className="mb-8">
                <Progress value={progress} className="h-2" />
            </div>
          )}
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
