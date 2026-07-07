'use client';

import { ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { useIsClient } from '@/hooks/useIsClient';

/**
 * SSR-safe motion.div wrapper.
 * Renders a static div on the server (hydration-safe) and
 * swaps to animated motion.div on the client.
 */
export function AnimatedDiv({
  children,
  className,
  ...motionProps
}: HTMLMotionProps<'div'> & { children?: ReactNode }) {
  const isClient = useIsClient();

  if (!isClient) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div className={className} {...motionProps}>
      {children}
    </motion.div>
  );
}

/**
 * SSR-safe wrapper for motion.span
 */
export function AnimatedSpan({
  children,
  className,
  ...motionProps
}: HTMLMotionProps<'span'> & { children?: ReactNode }) {
  const isClient = useIsClient();

  if (!isClient) {
    return <span className={className}>{children}</span>;
  }

  return (
    <motion.span className={className} {...motionProps}>
      {children}
    </motion.span>
  );
}


