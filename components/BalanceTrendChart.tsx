'use client';

import { useFinance } from '@/app/FinanceContext';
import { Card } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function BalanceTrendChart() {
  const { transactions } = useFinance();

  // Calculate daily balance
  const sortedTransactions = [...transactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  let runningBalance = 0;
  const dailyBalance = sortedTransactions.map((t) => {
    runningBalance += t.type === 'income' ? t.amount : -t.amount;
    return {
      date: new Date(t.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      balance: Math.max(0, runningBalance),
    };
  });

  return (
    <Card className="border border-slate-200/50 dark:border-slate-700/50 shadow-sm hover:shadow-lg transition-all duration-300 bg-white dark:bg-slate-800/90 backdrop-blur-sm">
      <div className="p-6 sm:p-8">
        <div className="mb-6">
          <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Balance Trend</h4>
          <p className="text-sm text-slate-600 dark:text-slate-400">Your financial progress over time</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={dailyBalance} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
            <defs>
              <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.05}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.4} />
            <XAxis
              dataKey="date"
              className="text-xs"
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              className="text-xs"
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: 'calc(var(--radius))',
                boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                fontSize: '14px',
              }}
              labelStyle={{ color: 'hsl(var(--foreground))', fontWeight: 600 }}
              formatter={(value) => [`$${Number(value).toFixed(2)}`, 'Balance']}
              labelFormatter={(label) => `Date: ${label}`}
            />
            <Line
              type="monotone"
              dataKey="balance"
              stroke="hsl(var(--primary))"
              strokeWidth={3}
              dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: 'hsl(var(--primary))', strokeWidth: 2, fill: 'hsl(var(--background))' }}
              isAnimationActive={true}
              animationDuration={1500}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
