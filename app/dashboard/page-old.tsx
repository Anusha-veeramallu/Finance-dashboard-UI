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

function DashboardContent() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="space-y-10 sm:space-y-12">
            {/* Header Section */}
            <div className="text-center space-y-4">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
                Welcome to Finance Master
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
                Take control of your finances with advanced analytics, insights, and comprehensive tracking
              </p>
            </div>

            {/* Summary Cards */}
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-6 sm:mb-8">Financial Overview</h2>
              <SummaryCards />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
              <div className="space-y-2">
                <h2 className="text-xl sm:text-2xl font-semibold text-foreground">Balance Trend</h2>
                <p className="text-sm text-muted-foreground">Track your financial progress over time</p>
                <BalanceTrendChart />
              </div>
              <div className="space-y-2">
                <h2 className="text-xl sm:text-2xl font-semibold text-foreground">Spending Breakdown</h2>
                <p className="text-sm text-muted-foreground">Analyze your expense categories</p>
                <SpendingBreakdownChart />
              </div>
            </div>

            {/* Insights */}
            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground">Financial Insights</h2>
              <p className="text-sm text-muted-foreground">AI-powered recommendations to optimize your finances</p>
              <InsightsSection />
            </div>

            {/* Transactions */}
            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground">Recent Transactions</h2>
              <p className="text-sm text-muted-foreground">Your latest financial activities</p>
              <TransactionsList />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default function DashboardPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    }
  }, [user, isLoading, router]);

  if (isLoading) return null;
  if (!user) return null;

  return (
    <FinanceProvider>
      <DashboardContent />
    </FinanceProvider>
  );
}
