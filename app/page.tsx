'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from './AuthContext';
import { useEffect } from 'react';

export default function Home() {
  const { financeUser, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      if (financeUser) {
        router.push('/dashboard');
      } else {
        router.push('/login');
      }
    }
  }, [financeUser, isLoading, router]);

  return null;
}
