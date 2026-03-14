
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/auth-store';
import { Button } from '@/components/ui/button';
import { Building2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const { currentUser, isLoading } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && currentUser) {
      router.push('/dashboard');
    }
  }, [currentUser, isLoading, router]);

  if (isLoading) return null;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-background">
      <div className="max-w-md w-full text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex justify-center">
          <div className="bg-primary p-4 rounded-2xl shadow-lg shadow-primary/20">
            <Building2 className="w-12 h-12 text-primary-foreground" />
          </div>
        </div>
        
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-foreground font-headline">
            CorpConnect
          </h1>
          <p className="text-muted-foreground text-lg">
            Empowering your enterprise with real-time insights and professional management.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Link href="/login" className="w-full sm:w-auto">
            <Button size="lg" className="w-full font-semibold">
              Sign In
            </Button>
          </Link>
          <Link href="/register" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full bg-card border-2 font-semibold group">
              Register Account
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        <div className="pt-12 text-sm text-muted-foreground">
          &copy; 2025 CorpConnect Dashboard. All rights reserved.
        </div>
      </div>
    </div>
  );
}
