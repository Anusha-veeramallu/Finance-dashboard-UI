'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
}

interface AuthContextType {
  financeUser: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [financeUser, setFinanceUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check if finance user is logged in on mount
  useEffect(() => {
    const savedFinanceUser = localStorage.getItem('financeUser');
    const savedLegacyUser = localStorage.getItem('user');

    if (savedFinanceUser) {
      setFinanceUser(JSON.parse(savedFinanceUser));
    } else if (savedLegacyUser) {
      setFinanceUser(JSON.parse(savedLegacyUser));
    }

    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    // Demo credentials validation
    const validCredentials = [
      { email: 'demo@example.com', password: 'demo123', name: 'John Doe' },
      { email: 'user@example.com', password: 'password123', name: 'Jane Smith' },
    ];

    const validUser = validCredentials.find(
      (cred) => cred.email === email && cred.password === password
    );

    if (!validUser) {
      throw new Error('Invalid email or password');
    }

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email: validUser.email,
      name: validUser.name,
    };

    setFinanceUser(newUser);
    localStorage.setItem('financeUser', JSON.stringify(newUser));
  };

  const logout = () => {
    setFinanceUser(null);
    localStorage.removeItem('financeUser');
  };

  return (
    <AuthContext.Provider value={{ financeUser, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
