'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('demo@example.com');
  const [password, setPassword] = useState('demo123');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(email, password);
      router.push('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background overflow-hidden relative">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
      
      <div className="relative flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-md">
          <Card className="border border-border/50 shadow-xl bg-card/95 backdrop-blur">
            <div className="p-8 sm:p-10">
              {/* Header */}
              <div className="mb-10">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
                  <span className="text-xl font-bold text-primary">$</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
                  Finance Pro
                </h1>
                <p className="text-sm text-muted-foreground mt-2">
                  Track your wealth, master your finances
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-semibold text-foreground">
                    Email Address
                  </label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    disabled={isLoading}
                    className="bg-input border-border h-11 focus:ring-2 focus:ring-primary/30"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="password" className="text-sm font-semibold text-foreground">
                    Password
                  </label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    disabled={isLoading}
                    className="bg-input border-border h-11 focus:ring-2 focus:ring-primary/30"
                  />
                </div>

                {error && (
                  <div className="bg-destructive/10 text-destructive text-sm p-4 rounded-lg border border-destructive/20">
                    {error}
                  </div>
                )}

                <Button 
                  type="submit" 
                  className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-lg group relative overflow-hidden" 
                  disabled={isLoading}
                >
                  <span className="flex items-center justify-center gap-2">
                    {isLoading ? 'Signing in...' : 'Sign In'}
                    {!isLoading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                  </span>
                </Button>
              </form>

              {/* Demo Credentials */}
              <div className="mt-8 pt-8 border-t border-border/50">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-4">
                  Demo Credentials
                </p>
                <div className="space-y-3">
                  <div className="bg-muted/30 p-3 rounded-lg border border-border/30">
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="text-sm font-mono text-foreground">demo@example.com</p>
                  </div>
                  <div className="bg-muted/30 p-3 rounded-lg border border-border/30">
                    <p className="text-xs text-muted-foreground">Password</p>
                    <p className="text-sm font-mono text-foreground">demo123</p>
                  </div>
                  <div className="bg-accent/5 p-3 rounded-lg border border-accent/20">
                    <p className="text-xs text-muted-foreground">Alternative Account</p>
                    <p className="text-sm font-mono text-foreground">user@example.com / password123</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Footer */}
          <p className="text-center text-xs text-muted-foreground mt-6">
            This is a demo application for showcasing a professional finance dashboard
          </p>
        </div>
      </div>
    </div>
  );
}
