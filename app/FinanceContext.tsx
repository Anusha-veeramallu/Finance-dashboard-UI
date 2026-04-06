'use client';

import React, { createContext, useState, useCallback } from 'react';
import { FinanceState, Transaction, TransactionType } from './types';
import { mockTransactions } from './mockData';

interface FinanceContextType extends FinanceState {
  setSelectedFilters: (filters: FinanceState['selectedFilters']) => void;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  updateTransaction: (id: string, transaction: Partial<Transaction>) => void;
  getFilteredTransactions: () => Transaction[];
}

export const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export function FinanceProvider({ children }: { children: React.ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [selectedFilters, setSelectedFilters] = useState({
    category: undefined,
    type: undefined,
    searchTerm: '',
  });

  const addTransaction = useCallback((transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
    };
    setTransactions((prev) => [newTransaction, ...prev]);
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const updateTransaction = useCallback((id: string, updates: Partial<Transaction>) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
  }, []);

  const getFilteredTransactions = useCallback(() => {
    return transactions.filter((t) => {
      if (selectedFilters.category && t.category !== selectedFilters.category) return false;
      if (selectedFilters.type && t.type !== selectedFilters.type) return false;
      if (selectedFilters.searchTerm && !t.description.toLowerCase().includes(selectedFilters.searchTerm.toLowerCase())) return false;
      return true;
    });
  }, [transactions, selectedFilters]);

  const value: FinanceContextType = {
    transactions,
    selectedFilters,
    setSelectedFilters,
    addTransaction,
    deleteTransaction,
    updateTransaction,
    getFilteredTransactions,
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const context = React.useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within FinanceProvider');
  }
  return context;
}
