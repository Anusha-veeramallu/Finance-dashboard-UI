'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/app/AuthContext';
import { useTheme } from '@/app/ThemeContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Moon, Sun, LogOut, Settings, X } from 'lucide-react';
import { useState } from 'react';

export function Navigation() {
  const { financeUser, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const router = useRouter();
  const pathname = usePathname();
  const [showProfileModal, setShowProfileModal] = useState(false);

  const handleLogout = () => {
    logout();
    setShowProfileModal(false);
    router.push('/login');
  };

  if (!financeUser) return null;

  const navItems = [
    { href: '/dashboard', label: 'Dashboard' },
  ];

  return (
    <>
      <nav className="border-b border-border/50 bg-card/95 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/dashboard" className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-xl font-bold text-primary-foreground">$</span>
              </div>
              <span className="text-xl font-bold text-foreground">Finance Master</span>
            </Link>

            <div className="flex items-center gap-2 sm:gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="hover:bg-primary/10 cursor-pointer transition-colors"
                title="Toggle dark mode"
              >
                {isDark ? (
                  <Sun className="h-5 w-5 text-amber-500" />
                ) : (
                  <Moon className="h-5 w-5 text-slate-600" />
                )}
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowProfileModal(!showProfileModal)}
                className="rounded-full hover:bg-primary/10 cursor-pointer transition-colors"
                title="Open profile"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-semibold text-sm">
                  {financeUser.name.charAt(0).toUpperCase()}
                </div>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Profile Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 bg-black/50 z-40 flex items-start justify-end pt-20 pr-4 sm:pr-6 lg:pr-8 transition-all" onClick={() => setShowProfileModal(false)}>
          <Card className="w-full max-w-md border border-border/40 shadow-xl bg-card animate-in fade-in slide-in-from-top-4 duration-200" onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-foreground">Profile</h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowProfileModal(false)}
                  className="hover:bg-muted cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              {/* Profile Info */}
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border/30">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground text-2xl font-bold">
                  {financeUser.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-foreground">{financeUser.name}</h4>
                  <p className="text-sm text-muted-foreground">{financeUser.email}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full justify-start gap-3 cursor-pointer hover:bg-muted transition-colors border-border/50"
                  onClick={() => {
                    router.push('/profile');
                    setShowProfileModal(false);
                  }}
                >
                  <Settings className="h-4 w-4" />
                  <span>Account Settings</span>
                </Button>
                <Button
                  className="w-full justify-start gap-3 bg-destructive hover:bg-destructive/90 text-destructive-foreground cursor-pointer transition-colors"
                  onClick={handleLogout}
                >
                  <LogOut className="h-4 w-4" />
                  <span>Sign Out</span>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </>
  );
}
