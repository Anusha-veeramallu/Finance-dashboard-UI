'use client';

import { useFinance } from '@/app/FinanceContext';
import { Card } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';

export function SummaryCards() {
  const { transactions } = useFinance();

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  const cards = [
    {
      label: 'Total Balance',
      value: `$${balance.toFixed(2)}`,
      icon: Wallet,
      color: 'text-primary',
      bgColor: 'from-primary/15 to-primary/25',
      accentColor: 'from-primary to-primary/80',
      description: 'Current account balance',
    },
    {
      label: 'Total Income',
      value: `$${totalIncome.toFixed(2)}`,
      icon: TrendingUp,
      color: 'text-emerald-600 dark:text-emerald-400',
      bgColor: 'from-emerald-500/15 to-emerald-600/25',
      accentColor: 'from-emerald-500 to-emerald-600',
      description: 'Income this period',
    },
    {
      label: 'Total Expenses',
      value: `$${totalExpenses.toFixed(2)}`,
      icon: TrendingDown,
      color: 'text-amber-600 dark:text-amber-400',
      bgColor: 'from-amber-500/15 to-amber-600/25',
      accentColor: 'from-amber-500 to-amber-600',
      description: 'Expenses this period',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <Card
            key={card.label}
            className={`relative overflow-hidden border-0 shadow-2xl bg-slate-800/90 backdrop-blur-xl border border-slate-700/50 hover:shadow-3xl transition-all duration-500 cursor-default group animate-in fade-in slide-in-from-bottom-4`}
            style={{ animationDelay: `${index * 150}ms` }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-slate-800/50 to-slate-900/50" />
            <div className="relative p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-400 mb-2 uppercase tracking-wide">{card.label}</p>
                  <p className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight break-words mb-2">{card.value}</p>
                  <p className="text-sm text-slate-500">{card.description}</p>
                </div>
                <div className={`flex-shrink-0 p-4 rounded-2xl bg-gradient-to-br ${card.bgColor} group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <Icon className={`w-6 sm:w-7 h-6 sm:h-7 ${card.color}`} />
                </div>
              </div>

              {/* Decorative gradient bar */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${card.accentColor}`} />
            </div>
          </Card>
        );
      })}
    </div>
  );
}