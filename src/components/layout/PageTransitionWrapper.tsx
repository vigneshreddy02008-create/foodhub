'use client';

import { usePathname } from 'next/navigation';
import { AnimatePresence } from 'framer-motion';
import { ReactNode } from 'react';
import { PageTransition } from '@/components/ui/PageTransition';

interface PageTransitionWrapperProps {
  children: ReactNode;
}

/**
 * Wraps page content with AnimatePresence and PageTransition.
 * Uses the current pathname as the key to trigger re-animation on navigation.
 */
export function PageTransitionWrapper({ children }: PageTransitionWrapperProps) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <PageTransition key={pathname} variant="fade" duration={0.25}>
        {children}
      </PageTransition>
    </AnimatePresence>
  );
}
