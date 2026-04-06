export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: string;
  type: TransactionType;
  description: string;
}

export interface FinanceState {
  transactions: Transaction[];
  selectedFilters: {
    category?: string;
    type?: TransactionType;
    searchTerm?: string;
  };
}
