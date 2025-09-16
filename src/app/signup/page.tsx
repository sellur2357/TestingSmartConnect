'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Icons } from '@/components/icons';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Loader2 } from 'lucide-react';


export default function SignUpPage() {
  const { user, loading, signInWithGoogle } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push('/student');
    }
  }, [user, loading, router]);

  const handleGoogleSignIn = async () => {
    try {
      await signInWithGoogle();
    } catch (error) {
      console.error('Google Sign-In Error:', error);
      // You could show a toast notification here
    }
  };
  
  if (loading || user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-md shadow-2xl border-t-4 border-primary animate-fade-in-up">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Link href="/" aria-label="Back to homepage">
              <Icons.logo className="h-12 w-12 text-primary" />
            </Link>
          </div>
          <CardTitle className="text-3xl font-headline">Create your Account</CardTitle>
          <CardDescription>Join SMARTConnect and start your journey. Sign up with Google to get started.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button onClick={handleGoogleSignIn} className="w-full" size="lg" disabled={loading}>
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Sign up with Google
          </Button>
           <p className="px-8 text-center text-sm text-muted-foreground">
              Already have an account?{' '}
              <Link
                href="/login"
                className="underline underline-offset-4 hover:text-primary"
              >
                Log In
              </Link>
            </p>
        </CardContent>
      </Card>
    </div>
  );
}
