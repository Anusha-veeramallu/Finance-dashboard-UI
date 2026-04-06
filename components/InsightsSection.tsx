'use client';

import { useFinance } from '@/app/FinanceContext';
import { Card } from '@/components/ui/card';
import { AlertCircle, TrendingUp } from 'lucide-react';

export function InsightsSection() {
  const { transactions } = useFinance();

  // Calculate insights
  const expenses = transactions.filter((t) => t.type === 'expense');
  const income = transactions.filter((t) => t.type === 'income');

  const expensesByCategory = expenses.reduce(
    (acc, t) => {
      const existing = acc.find((item) => item.name === t.category);
      if (existing) {
        existing.value += t.amount;
      } else {
        acc.push({ name: t.category, value: t.amount });
      }
      return acc;
    },
    [] as { name: string; value: number }[]
  );

  const topCategory = expensesByCategory.length > 0
    ? expensesByCategory.reduce((max, item) => (item.value > max.value ? item : max))
    : null;

  const totalExpenses = expenses.reduce((sum, t) => sum + t.amount, 0);
  const totalIncome = income.reduce((sum, t) => sum + t.amount, 0);
  const averageTransaction = expenses.length > 0 ? totalExpenses / expenses.length : 0;

  const currentMonth = new Date().getMonth();
  const previousMonth = currentMonth === 0 ? 11 : currentMonth - 1;

  const currentMonthExpenses = expenses
    .filter((t) => new Date(t.date).getMonth() === currentMonth)
    .reduce((sum, t) => sum + t.amount, 0);

  const previousMonthExpenses = expenses
    .filter((t) => new Date(t.date).getMonth() === previousMonth)
    .reduce((sum, t) => sum + t.amount, 0);

  const monthChange = previousMonthExpenses > 0
    ? (((currentMonthExpenses - previousMonthExpenses) / previousMonthExpenses) * 100).toFixed(1)
    : '0';

  const savingsRate = totalIncome > 0
    ? (((totalIncome - totalExpenses) / totalIncome) * 100).toFixed(1)
    : '0';

  const insights = [
    {
      title: 'Highest Spending Category',
      value: topCategory ? `${topCategory.name}` : 'N/A',
      amount: topCategory ? `$${topCategory.value.toFixed(2)}` : '',
      icon: AlertCircle,
      color: 'text-amber-600 dark:text-amber-400',
      bgColor: 'from-amber-50 to-amber-25 dark:from-amber-950/50 dark:to-amber-900/30',
      borderColor: 'border-amber-200 dark:border-amber-800/50',
    },
    {
      title: 'Average Transaction',
      value: `$${averageTransaction.toFixed(2)}`,
      icon: TrendingUp,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'from-blue-50 to-blue-25 dark:from-blue-950/50 dark:to-blue-900/30',
      borderColor: 'border-blue-200 dark:border-blue-800/50',
    },
    {
      title: 'Month-over-Month Change',
      value: `${monthChange}%`,
      subtext: monthChange === '0' ? 'No change' : monthChange > '0' ? 'Increase' : 'Decrease',
      icon: TrendingUp,
      color: monthChange === '0' ? 'text-slate-600 dark:text-slate-400' : monthChange > '0' ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400',
      bgColor: monthChange === '0' ? 'from-slate-50 to-slate-25 dark:from-slate-950/50 dark:to-slate-900/30' : monthChange > '0' ? 'from-red-50 to-red-25 dark:from-red-950/50 dark:to-red-900/30' : 'from-emerald-50 to-emerald-25 dark:from-emerald-950/50 dark:to-emerald-900/30',
      borderColor: monthChange === '0' ? 'border-slate-200 dark:border-slate-800/50' : monthChange > '0' ? 'border-red-200 dark:border-red-800/50' : 'border-emerald-200 dark:border-emerald-800/50',
    },
    {
      title: 'Savings Rate',
      value: `${savingsRate}%`,
      icon: TrendingUp,
      color: 'text-emerald-600 dark:text-emerald-400',
      bgColor: 'from-emerald-50 to-emerald-25 dark:from-emerald-950/50 dark:to-emerald-900/30',
      borderColor: 'border-emerald-200 dark:border-emerald-800/50',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4">
      {insights.map((insight, index) => {
        const Icon = insight.icon;
        return (
          <Card key={insight.title} className={`border ${insight.borderColor} shadow-sm hover:shadow-lg hover:border-opacity-60 transition-all duration-300 bg-gradient-to-br ${insight.bgColor} cursor-default group animate-in fade-in slide-in-from-bottom-2`}
                style={{ animationDelay: `${index * 100}ms` }}>
            <div className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`flex-shrink-0 p-2 rounded-lg bg-gradient-to-br ${insight.color.replace('text-', 'from-').replace('-600', '-500').replace('-400', '-400')} to-transparent`}>
                      <Icon className={`w-4 h-4 ${insight.color}`} />
                    </div>
                    <p className="text-sm font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide">
                      {insight.title}
                    </p>
                  </div>
                  <p className={`text-2xl font-bold ${insight.color} mb-1 break-words`}>
                    {insight.value}
                  </p>
                  {insight.amount && (
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{insight.amount}</p>
                  )}
                  {insight.subtext && (
                    <p className={`text-xs font-medium mt-1 ${
                      insight.subtext === 'Increase' ? 'text-red-600 dark:text-red-400' :
                      insight.subtext === 'Decrease' ? 'text-emerald-600 dark:text-emerald-400' :
                      'text-slate-500 dark:text-slate-400'
                    }`}>
                      {insight.subtext}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
