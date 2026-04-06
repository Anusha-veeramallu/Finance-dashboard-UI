'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '../AuthContext';
import { useEffect, useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Bell,
  Lock,
  Palette,
  CreditCard,
  Shield,
  LogOut,
  Copy,
  Check,
  User,
  Mail,
  Calendar,
  Activity,
  Settings,
  Key,
  Smartphone
} from 'lucide-react';

export default function ProfilePage() {
  const { financeUser, isLoading, logout } = useAuth();
  const router = useRouter();
  const [copiedId, setCopiedId] = useState(false);

  useEffect(() => {
    if (!isLoading && !financeUser) {
      router.push('/login');
    }
  }, [financeUser, isLoading, router]);

  if (isLoading) return null;
  if (!financeUser) return null;

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const handleCopyId = () => {
    navigator.clipboard.writeText(financeUser.id);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {/* Header Section */}
          <div className="mb-10">
            <div className="text-center mb-8">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
                Account Settings
              </h1>
              <p className="text-muted-foreground text-lg">
                Manage your account preferences and security settings
              </p>
            </div>

            {/* Profile Card */}
            <Card className="border border-slate-200/50 dark:border-slate-700/50 shadow-sm hover:shadow-lg transition-all duration-300 bg-white dark:bg-slate-800/90 backdrop-blur-sm">
              <div className="p-8 sm:p-10">
                <div className="flex flex-col sm:flex-row items-center gap-8">
                  <div className="relative">
                    <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-4xl sm:text-5xl font-bold text-primary-foreground shadow-lg">
                      {financeUser.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-emerald-500 rounded-full border-4 border-background flex items-center justify-center">
                      <Shield className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">{financeUser.name}</h2>
                    <p className="text-muted-foreground text-lg mb-4">{financeUser.email}</p>
                    <div className="flex flex-wrap justify-center sm:justify-start gap-3">
                      <Badge className="bg-accent/15 text-accent-foreground border-accent/30 px-4 py-1">
                        <Shield className="w-3 h-3 mr-1" />
                        Premium Member
                      </Badge>
                      <Badge className="bg-green-500/15 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800 px-4 py-1">
                        <Activity className="w-3 h-3 mr-1" />
                        Active
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Account Overview Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
            <Card className="border border-slate-200/50 dark:border-slate-700/50 shadow-sm hover:shadow-lg transition-all duration-300 bg-white dark:bg-slate-800/90 backdrop-blur-sm">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm font-medium">Account Status</p>
                    <p className="text-2xl font-bold text-foreground">Active</p>
                  </div>
                  <Shield className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
                </div>
              </div>
            </Card>

            <Card className="border border-slate-200/50 dark:border-slate-700/50 shadow-sm hover:shadow-lg transition-all duration-300 bg-white dark:bg-slate-800/90 backdrop-blur-sm">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm font-medium">Member Since</p>
                    <p className="text-2xl font-bold text-foreground">{new Date().getFullYear()}</p>
                  </div>
                  <Calendar className="w-8 h-8 text-primary" />
                </div>
              </div>
            </Card>

            <Card className="border border-slate-200/50 dark:border-slate-700/50 shadow-sm hover:shadow-lg transition-all duration-300 bg-white dark:bg-slate-800/90 backdrop-blur-sm">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm font-medium">Last Login</p>
                    <p className="text-2xl font-bold text-foreground">Today</p>
                  </div>
                  <Activity className="w-8 h-8 text-accent" />
                </div>
              </div>
            </Card>

            <Card className="border border-slate-200/50 dark:border-slate-700/50 shadow-sm hover:shadow-lg transition-all duration-300 bg-white dark:bg-slate-800/90 backdrop-blur-sm">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm font-medium">Plan</p>
                    <p className="text-2xl font-bold text-foreground">Premium</p>
                  </div>
                  <CreditCard className="w-8 h-8 text-accent" />
                </div>
              </div>
            </Card>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Personal Information */}
            <div className="lg:col-span-2 space-y-8">
              <Card className="border border-slate-200/50 dark:border-slate-700/50 shadow-sm hover:shadow-lg transition-all duration-300 bg-white dark:bg-slate-800/90 backdrop-blur-sm">
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center">
                      <User className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">Personal Information</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                        Full Name
                      </label>
                      <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-xl border border-border">
                        <User className="w-5 h-5 text-muted-foreground" />
                        <span className="text-foreground font-medium">{financeUser.email}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                        Email Address
                      </label>
                      <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-xl border border-border">
                        <Mail className="w-5 h-5 text-muted-foreground" />
                        <span className="text-foreground font-medium">{financeUser.email}</span>
                      </div>
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <label className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                        User ID
                      </label>
                      <button
                        onClick={handleCopyId}
                        className="w-full flex items-center justify-between gap-3 p-4 bg-muted/50 rounded-xl border border-border hover:bg-muted transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <Key className="w-5 h-5 text-muted-foreground" />
                          <span className="text-muted-foreground font-mono text-sm break-all text-left">
                            {financeUser.id}
                          </span>
                        </div>
                        {copiedId ? (
                          <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                        ) : (
                          <Copy className="w-5 h-5 text-muted-foreground group-hover:text-foreground flex-shrink-0" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Security Settings */}
              <Card className="border border-slate-200/50 dark:border-slate-700/50 shadow-sm hover:shadow-lg transition-all duration-300 bg-white dark:bg-slate-800/90 backdrop-blur-sm">
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">Security Settings</h3>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 bg-muted/50 rounded-xl border border-border">
                      <div className="flex items-center gap-4">
                        <Lock className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <p className="font-semibold text-foreground">Password</p>
                          <p className="text-sm text-muted-foreground">Last changed 30 days ago</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="border-border hover:bg-accent hover:text-accent-foreground">
                        Change
                      </Button>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-muted/50 rounded-xl border border-border">
                      <div className="flex items-center gap-4">
                        <Smartphone className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <p className="font-semibold text-foreground">Two-Factor Authentication</p>
                          <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">Disabled</span>
                        <Button variant="outline" size="sm" className="border-border hover:bg-accent hover:text-accent-foreground">
                          Enable
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Preferences Sidebar */}
            <div className="space-y-8">
              <Card className="border border-slate-200/50 dark:border-slate-700/50 shadow-sm hover:shadow-lg transition-all duration-300 bg-white dark:bg-slate-800/90 backdrop-blur-sm">
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-lg bg-accent/15 flex items-center justify-center">
                      <Settings className="w-4 h-4 text-accent" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground">Preferences</h3>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Bell className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm font-medium text-foreground">Email Notifications</span>
                      </div>
                      <div className="w-11 h-6 bg-emerald-500 rounded-full relative cursor-pointer">
                        <div className="absolute top-0.5 right-0.5 w-5 h-5 bg-white rounded-full shadow-sm" />
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Palette className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm font-medium text-foreground">Dark Mode</span>
                      </div>
                      <div className="w-11 h-6 bg-slate-600 rounded-full relative cursor-pointer">
                        <div className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm" />
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Danger Zone */}
              <Card className="border border-red-200/50 dark:border-red-800/50 shadow-sm hover:shadow-lg transition-all duration-300 bg-white dark:bg-slate-800/90 backdrop-blur-sm">
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-lg bg-red-500/15 flex items-center justify-center">
                      <LogOut className="w-4 h-4 text-red-600 dark:text-red-400" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground">Danger Zone</h3>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    Once you delete your account, there is no going back. Please be certain.
                  </p>
                  <Button
                    className="w-full bg-red-600 hover:bg-red-700 text-white border-0"
                    onClick={handleLogout}
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}