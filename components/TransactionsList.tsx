'use client';

import { useFinance } from '@/app/FinanceContext';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import { categories } from '@/app/mockData';
import { useState } from 'react';

export function TransactionsList() {
  const { 
    selectedFilters, 
    setSelectedFilters, 
    getFilteredTransactions,
  } = useFinance();

  const filteredTransactions = getFilteredTransactions();
  const [sortBy, setSortBy] = useState<'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc'>('date-desc');

  const sortedTransactions = [...filteredTransactions].sort((a, b) => {
    switch (sortBy) {
      case 'date-desc':
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      case 'date-asc':
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      case 'amount-desc':
        return b.amount - a.amount;
      case 'amount-asc':
        return a.amount - b.amount;
    }
  });

  return (
    <Card className="border border-slate-200/50 dark:border-slate-700/50 shadow-sm hover:shadow-lg transition-all duration-300 bg-white dark:bg-slate-800/90 backdrop-blur-sm">
      <div className="p-5 sm:p-8">
      
      {/* Filters */}
      <div className="flex flex-col gap-3 sm:gap-4 mb-6 sm:mb-8 pb-6 sm:pb-8 border-b border-border/30">
        <div className="relative">
          <Input
            placeholder="Search by description or category..."
            value={selectedFilters.searchTerm || ''}
            onChange={(e) =>
              setSelectedFilters({
                ...selectedFilters,
                searchTerm: e.target.value,
              })
            }
            className="bg-input border-border h-10 sm:h-11 text-sm cursor-text"
          />
        </div>
        
        <div className="flex gap-1">
          <Select
            value={selectedFilters.type || 'all'}
            onValueChange={(value) =>
              setSelectedFilters({
                ...selectedFilters,
                type: value === 'all' ? undefined : (value as any),
              })
            }
          >
            <SelectTrigger className="h-10 sm:h-11 text-sm cursor-pointer">
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="income">Income</SelectItem>
              <SelectItem value="expense">Expense</SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={selectedFilters.category || 'all'}
            onValueChange={(value) =>
              setSelectedFilters({
                ...selectedFilters,
                category: value === 'all' ? undefined : value,
              })
            }
          >
            <SelectTrigger className="h-10 sm:h-11 text-sm cursor-pointer">
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={sortBy}
            onValueChange={(value) => setSortBy(value as any)}
          >
            <SelectTrigger className="h-10 sm:h-11 text-sm cursor-pointer">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="date-desc">Date (Newest)</SelectItem>
              <SelectItem value="date-asc">Date (Oldest)</SelectItem>
              <SelectItem value="amount-desc">Amount (High to Low)</SelectItem>
              <SelectItem value="amount-asc">Amount (Low to High)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Transactions Table */}
      {sortedTransactions.length > 0 ? (
        <div className="overflow-x-auto -mx-5 sm:-mx-8 px-5 sm:px-8">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b border-border/30 bg-muted/20">
                <th className="py-3 sm:py-4 px-3 sm:px-4 font-semibold text-foreground text-xs sm:text-sm">Date</th>
                <th className="py-3 sm:py-4 px-3 sm:px-4 font-semibold text-foreground text-xs sm:text-sm">Description</th>
                <th className="py-3 sm:py-4 px-3 sm:px-4 font-semibold text-foreground text-xs sm:text-sm">Category</th>
                <th className="text-right py-3 sm:py-4 px-3 sm:px-4 font-semibold text-foreground text-xs sm:text-sm">Amount</th>
                <th className="text-center py-3 sm:py-4 px-3 sm:px-4 font-semibold text-foreground text-xs sm:text-sm">Type</th>
              </tr>
            </thead>
            <tbody>
              {sortedTransactions.map((transaction) => (
                <tr key={transaction.id} className="border-b border-border/20 hover:bg-muted/50 transition-colors duration-150 cursor-default">
                  <td className="py-3 sm:py-4 px-3 sm:px-4 text-muted-foreground text-xs sm:text-sm">
                    {new Date(transaction.date).toLocaleDateString('en-US', { year: '2-digit', month: 'short', day: 'numeric' })}
                  </td>
                  <td className="py-3 sm:py-4 px-3 sm:px-4 font-medium text-foreground text-xs sm:text-sm">{transaction.description}</td>
                  <td className="py-3 sm:py-4 px-3 sm:px-4">
                    <span className="bg-accent/15 text-accent-foreground text-xs px-2 sm:px-3 py-1 sm:py-1.5 rounded-full font-medium inline-block">
                      {transaction.category}
                    </span>
                  </td>
                  <td className="text-right py-3 sm:py-4 px-3 sm:px-4 font-semibold text-foreground text-xs sm:text-sm">
                    <span className={transaction.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}>
                      {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                    </span>
                  </td>
                  <td className="py-3 sm:py-4 px-3 sm:px-4 text-center">
                    <span
                      className={`text-xs px-2 sm:px-3 py-1 sm:py-1.5 rounded-full font-medium inline-block ${
                        transaction.type === 'income'
                          ? 'bg-green-500/20 text-green-700 dark:text-green-300'
                          : 'bg-red-500/20 text-red-700 dark:text-red-300'
                      }`}
                    >
                      {transaction.type === 'income' ? 'Income' : 'Expense'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="py-12 sm:py-16 text-center text-muted-foreground">
          <p className="text-sm sm:text-base">No transactions found</p>
        </div>
      )}
      </div>
    </Card>
  );
}
