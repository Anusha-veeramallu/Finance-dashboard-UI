'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '../AuthContext';
import { useEffect, useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bell, Lock, Palette, CreditCard, Shield, LogOut, Copy, Check } from 'lucide-react';

export default function ProfilePage() {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  const [copiedId, setCopiedId] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    }
  }, [user, isLoading, router]);

  if (isLoading) return null;
  if (!user) return null;

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const handleCopyId = () => {
    navigator.clipboard.writeText(user.id);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
        
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
          {/* Profile Header */}
          <div className="mb-8 sm:mb-12">
            <Card className="border border-border/40 shadow-lg bg-gradient-to-br from-primary/15 via-primary/5 to-transparent overflow-hidden">
              <div className="p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                  <div className="w-24 sm:w-32 h-24 sm:h-32 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground text-4xl sm:text-5xl font-bold shadow-lg flex-shrink-0">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <h1 className="text-2xl sm:text-4xl font-bold text-foreground mb-2">{user.name}</h1>
                    <p className="text-base text-muted-foreground mb-4">{user.email}</p>
                    <div className="flex flex-wrap gap-2">
                      <span className="inline-block bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 px-3 py-1 rounded-full text-xs font-semibold">Premium Member</span>
                      <span className="inline-block bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-semibold">Active</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Account Information Section */}
          <div className="mb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">Account Information</h2>
            <Card className="border border-border/40 shadow-sm hover:shadow-md transition-all bg-gradient-to-br from-secondary/5 to-transparent">
              <div className="p-6 sm:p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs sm:text-sm font-semibold text-muted-foreground uppercase tracking-wide">Full Name</label>
                    <div className="p-4 bg-input border border-border/40 rounded-xl text-foreground font-medium">
                      {user.name}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs sm:text-sm font-semibold text-muted-foreground uppercase tracking-wide">Email Address</label>
                    <div className="p-4 bg-input border border-border/40 rounded-xl text-foreground">
                      {user.email}
                    </div>
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <label className="text-xs sm:text-sm font-semibold text-muted-foreground uppercase tracking-wide">User ID</label>
                    <button onClick={handleCopyId} className="w-full p-4 bg-input border border-border/40 rounded-xl text-foreground font-mono text-xs sm:text-sm break-all text-left hover:bg-input/80 transition-colors cursor-pointer group flex items-center justify-between">
                      <span>{user.id}</span>
                      <span className="flex-shrink-0 ml-2">
                        {copiedId ? (
                          <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <Copy className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                        )}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Account Stats */}
          <div className="mb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">Account Stats</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <Card className="border border-border/40 shadow-sm hover:shadow-md transition-all bg-gradient-to-br from-emerald-500/10 to-transparent">
                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">Status</p>
                  <p className="text-lg sm:text-xl font-bold text-emerald-600 dark:text-emerald-400">Active</p>
                </div>
              </Card>

              <Card className="border border-border/40 shadow-sm hover:shadow-md transition-all bg-gradient-to-br from-primary/10 to-transparent">
                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                      <CreditCard className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">Member Since</p>
                  <p className="text-lg sm:text-xl font-bold text-foreground">{new Date().getFullYear()}</p>
                </div>
              </Card>

              <Card className="border border-border/40 shadow-sm hover:shadow-md transition-all bg-gradient-to-br from-accent/10 to-transparent">
                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                      <Bell className="w-5 h-5 text-accent" />
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">Last Login</p>
                  <p className="text-lg sm:text-xl font-bold text-foreground">Today</p>
                </div>
              </Card>

              <Card className="border border-border/40 shadow-sm hover:shadow-md transition-all bg-gradient-to-br from-orange-500/10 to-transparent">
                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center">
                      <CreditCard className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">Plan</p>
                  <p className="text-lg sm:text-xl font-bold text-orange-600 dark:text-orange-400">Premium</p>
                </div>
              </Card>
            </div>
          </div>

          {/* Settings Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Security */}
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Lock className="w-5 h-5 text-primary" />
                Security
              </h2>
              <Card className="border border-border/40 shadow-sm hover:shadow-md transition-all bg-gradient-to-br from-primary/5 to-transparent">
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between pb-4 border-b border-border/30">
                    <div>
                      <p className="font-semibold text-foreground mb-1">Password</p>
                      <p className="text-sm text-muted-foreground">Change your password regularly</p>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full border-border/50 hover:bg-muted cursor-pointer transition-colors justify-center gap-2">
                    <Lock className="w-4 h-4" />
                    Change Password
                  </Button>
                </div>
              </Card>
            </div>

            {/* Preferences */}
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Palette className="w-5 h-5 text-accent" />
                Preferences
              </h2>
              <Card className="border border-border/40 shadow-sm hover:shadow-md transition-all bg-gradient-to-br from-accent/5 to-transparent">
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between pb-4 border-b border-border/30">
                    <div>
                      <p className="font-semibold text-foreground mb-1">Email Notifications</p>
                      <p className="text-sm text-muted-foreground">Get updates about your account</p>
                    </div>
                    <div className="w-12 h-7 bg-primary/30 rounded-full relative cursor-pointer transition-colors hover:bg-primary/40">
                      <div className="absolute top-1 right-1 w-5 h-5 bg-primary rounded-full shadow-sm transition-transform" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-foreground mb-1">Two-Factor Authentication</p>
                      <p className="text-sm text-muted-foreground">Enhanced security for your account</p>
                    </div>
                    <div className="w-12 h-7 bg-muted rounded-full relative cursor-pointer transition-colors hover:bg-muted/80">
                      <div className="absolute top-1 left-1 w-5 h-5 bg-muted-foreground rounded-full shadow-sm transition-transform" />
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Danger Zone */}
          <Card className="border border-destructive/30 shadow-sm bg-gradient-to-br from-destructive/5 to-transparent">
            <div className="p-6 sm:p-8">
              <h2 className="text-lg sm:text-xl font-bold text-destructive mb-4">Danger Zone</h2>
              <p className="text-sm text-muted-foreground mb-6">Once you delete your account, there is no going back. Please be certain.</p>
              <Button 
                className="bg-destructive hover:bg-destructive/90 text-destructive-foreground cursor-pointer transition-colors w-full sm:w-auto flex items-center justify-center gap-2" 
                onClick={handleLogout}
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </Button>
            </div>
          </Card>
        </div>
      </main>
    </>
  );
}
