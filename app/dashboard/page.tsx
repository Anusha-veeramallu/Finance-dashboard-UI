'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '../AuthContext';
import { useEffect } from 'react';
import { FinanceProvider } from '../FinanceContext';
import { Navigation } from '@/components/Navigation';
import { SummaryCards } from '@/components/SummaryCards';
import { BalanceTrendChart } from '@/components/BalanceTrendChart';
import { SpendingBreakdownChart } from '@/components/SpendingBreakdownChart';
import { TransactionsList } from '@/components/TransactionsList';
import { InsightsSection } from '@/components/InsightsSection';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TrendingUp, DollarSign, Activity, CreditCard } from 'lucide-react';

function DashboardContent() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.05),transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)] bg-[radial-gradient(circle_at_80%_80%,rgba(16,185,129,0.05),transparent_50%)] dark:bg-[radial-gradient(circle_at_80%_80%,rgba(255,119,198,0.1),transparent_50%)] bg-[radial-gradient(circle_at_40%_70%,rgba(245,158,11,0.05),transparent_50%)] dark:bg-[radial-gradient(circle_at_40%_70%,rgba(120,219,226,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent dark:from-black/20 dark:via-transparent dark:to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="space-y-10 sm:space-y-12">
            {/* Header Section */}
            <div className="text-center space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white tracking-tight">
                Welcome to Finance Master
              </h1>
              <p className="text-xl sm:text-2xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
                Take control of your finances with advanced analytics, smart insights, and comprehensive tracking
              </p>
            </div>

            {/* Financial Overview Cards */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-8 text-center">
                Financial Overview
              </h2>
              <SummaryCards />
            </div>

            {/* Analytics Dashboard */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              {/* Main Charts */}
              <div className="xl:col-span-2 space-y-8">
                {/* Balance Trend */}
                <Card className="border-0 shadow-2xl bg-white dark:bg-slate-800/90 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
                  <div className="p-8">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg">
                        <TrendingUp className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Balance Trend</h3>
                        <p className="text-slate-600 dark:text-slate-400">Track your financial progress over time</p>
                      </div>
                    </div>
                    <BalanceTrendChart />
                  </div>
                </Card>

                {/* Spending Breakdown */}
                <Card className="border-0 shadow-2xl bg-white dark:bg-slate-800/90 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
                  <div className="p-8">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-accent/80 flex items-center justify-center shadow-lg">
                        <DollarSign className="w-6 h-6 text-accent-foreground" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Spending Breakdown</h3>
                        <p className="text-slate-600 dark:text-slate-400">Analyze your expense categories</p>
                      </div>
                    </div>
                    <SpendingBreakdownChart />
                  </div>
                </Card>
              </div>

              {/* Insights Sidebar */}
              <div className="space-y-8">
                <Card className="border-0 shadow-2xl bg-white dark:bg-slate-800/90 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-50/80 to-white/60 dark:from-slate-800/80 dark:to-slate-900/60" />
                  <div className="relative p-6 sm:p-8">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg">
                        <Activity className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Smart Insights</h3>
                      <p className="text-slate-600 dark:text-slate-300">Smart insights and recommendations</p>
                      </div>
                    </div>
                    <InsightsSection />
                  </div>
                </Card>

                {/* Quick Actions */}
                <Card className="border-0 shadow-2xl bg-slate-800/90 backdrop-blur-xl border border-slate-700/50">
                  <div className="p-8">
                    <h3 className="text-xl font-bold text-white mb-6">Quick Actions</h3>
                    <div className="space-y-4">
                      <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white border-0 h-12 text-lg font-semibold shadow-lg">
                        Add Transaction
                      </Button>
                      <Button variant="outline" className="w-full border-2 border-slate-600 text-slate-300 h-12 text-lg font-semibold hover:bg-slate-700 hover:text-white transition-colors">
                        View Reports
                      </Button>
                      <Button variant="outline" className="w-full border-2 border-slate-600 text-slate-300 h-12 text-lg font-semibold hover:bg-slate-700 hover:text-white transition-colors">
                        Set Budget
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Recent Transactions */}
            <Card className="border-0 shadow-2xl bg-slate-800/90 backdrop-blur-xl border border-slate-700/50 overflow-hidden">
              <div className="p-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                    <CreditCard className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">Recent Transactions</h3>
                    <p className="text-slate-400">Your latest financial activities</p>
                  </div>
                </div>
                <TransactionsList />
              </div>
            </Card>
          </div>
        </div>
      </main>
    </>
  );
}

export default function DashboardPage() {
  const { financeUser, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !financeUser) {
      router.push('/login');
    }
  }, [financeUser, isLoading, router]);

  if (isLoading) return null;
  if (!financeUser) return null;

  return (
    <FinanceProvider>
      <DashboardContent />
    </FinanceProvider>
  );
}