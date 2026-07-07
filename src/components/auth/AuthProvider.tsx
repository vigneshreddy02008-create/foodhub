'use client';

import { useEffect, type ReactNode } from 'react';
import { useSupabaseAuth } from '@/hooks/useSupabaseAuth';

export function AuthProvider({ children }: { children: ReactNode }) {
  const { initializeSession } = useSupabaseAuth();

  useEffect(() => {
    initializeSession();
  }, [initializeSession]);

  return <>{children}</>;
}
