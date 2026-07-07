'use client';

import { useEffect } from 'react';
import { Toaster } from 'sonner';
import { CartSheet } from '@/components/cart/CartSheet';
import { ChatBot } from '@/components/ai/ChatBot';
import { PwaRegister } from '@/components/layout/PwaRegister';
import { PwaInstallPrompt } from '@/components/layout/PwaInstallPrompt';
import { AuthProvider } from '@/components/auth/AuthProvider';
import { MobileBottomNav } from '@/components/layout/MobileBottomNav';
import { useUIStore } from '@/store/uiStore';

export function Providers({ children }: { children: React.ReactNode }) {
  const { setDarkMode } = useUIStore();

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = savedTheme ? savedTheme === 'dark' : prefersDark;
    setDarkMode(isDark);
  }, [setDarkMode]);

  return (
    <>
      <AuthProvider>
        <PwaRegister />
        {children}
      </AuthProvider>
      <PwaInstallPrompt />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'var(--background)',
            color: 'var(--foreground)',
            border: '1px solid var(--border)',
          },
        }}
      />
      <CartSheet />
      <ChatBot />
      <MobileBottomNav />
    </>
  );
}
