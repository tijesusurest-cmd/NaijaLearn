'use client';
import { useForm } from 'react-hook-form';
import { signupUser } from '@/firebase/auth';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

type SignupFormInputs = {
  displayName: string;
  email: string;
  password: string;
};

export default function SignupPage() {
  const { register, handleSubmit } = useForm<SignupFormInputs>();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const onSubmit = async (data: SignupFormInputs) => {
    setLoading(true);
    setError(null);
    const result = await signupUser(data.email, data.password, data.displayName);
    setLoading(false);

    if (!result.success) {
      setError(result.error || 'An unknown error occurred during sign-up.');
    } else {
      toast({
        title: 'Signup Successful!',
        description: 'A verification email has been sent. Please verify your email before logging in.',
      });
      router.push('/login');
    }
  };

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">Sign Up</CardTitle>
        <CardDescription>
          Create an account to start your language learning journey.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <Input
            {...register('displayName')}
            type="text"
            placeholder="Full Name"
            required
          />
          <Input
            {...register('email')}
            type="email"
            placeholder="Email"
            required
          />
          <Input
            {...register('password')}
            type="password"
            placeholder="Password"
            required
          />
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating Account...
              </>
            ) : (
              'Create Account'
            )}
          </Button>
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        </form>
      </CardContent>
      <CardFooter>
        <div className="text-center text-sm text-muted-foreground w-full">
          Already have an account?{' '}
          <Link
            href="/login"
            className="underline underline-offset-4 hover:text-primary"
          >
            Sign in
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}
