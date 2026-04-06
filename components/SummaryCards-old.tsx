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
      bgColor: 'bg-primary/15',
      accentColor: 'from-primary/10 to-primary/5',
      trend: balance >= 0 ? 'positive' : 'negative',
      description: 'Current account balance',
    },
    {
      label: 'Total Income',
      value: `$${totalIncome.toFixed(2)}`,
      icon: TrendingUp,
      color: 'text-emerald-600 dark:text-emerald-400',
      bgColor: 'bg-emerald-500/15',
      accentColor: 'from-emerald-500/10 to-emerald-500/5',
      trend: 'positive',
      description: 'Income this period',
    },
    {
      label: 'Total Expenses',
      value: `$${totalExpenses.toFixed(2)}`,
      icon: TrendingDown,
      color: 'text-orange-600 dark:text-orange-400',
      bgColor: 'bg-orange-500/15',
      accentColor: 'from-orange-500/10 to-orange-500/5',
      trend: 'negative',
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
            className={`relative overflow-hidden border border-border/50 bg-gradient-to-br ${card.accentColor} shadow-lg hover:shadow-xl hover:border-border/70 transition-all duration-300 cursor-default group animate-in fade-in slide-in-from-bottom-4`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="relative p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-muted-foreground mb-2 uppercase tracking-wide">{card.label}</p>
                  <p className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight break-words mb-1">{card.value}</p>
                  <p className="text-xs text-muted-foreground">{card.description}</p>
                </div>
                <div className={`flex-shrink-0 p-4 rounded-2xl ${card.bgColor} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-6 sm:w-7 h-6 sm:h-7 ${card.color}`} />
                </div>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
