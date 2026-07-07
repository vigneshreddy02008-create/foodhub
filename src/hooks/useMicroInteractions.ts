'use client';

import type { HTMLMotionProps } from 'framer-motion';

/**
 * Reusable animation presets for micro-interactions.
 * Use `whileHover`, `whileTap`, and `whileFocus` on motion elements.
 */

export const microInteractions = {
  /**
   * Subtle scale on hover and tap — for cards, buttons, interactive panels
   */
  scale: {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
    transition: { type: 'spring', stiffness: 400, damping: 17 },
  } satisfies HTMLMotionProps<'div'>,

  /**
   * Slight lift with shadow — for cards, menu items
   */
  lift: {
    whileHover: { y: -2, boxShadow: '0 8px 25px rgba(0,0,0,0.08)' },
    whileTap: { y: 0, boxShadow: '0 2px 8px rgba(0,0,0,0.04)' },
    transition: { type: 'spring', stiffness: 400, damping: 20 },
  } satisfies HTMLMotionProps<'div'>,

  /**
   * Gentle grow — for images, avatars
   */
  grow: {
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.95 },
    transition: { type: 'spring', stiffness: 300, damping: 15 },
  } satisfies HTMLMotionProps<'div'>,

  /**
   * Brightness pulse — for icons, buttons
   */
  pulse: {
    whileHover: { scale: 1.1 },
    whileTap: { scale: 0.9 },
    transition: { type: 'spring', stiffness: 500, damping: 15 },
  } satisfies HTMLMotionProps<'div'>,

  /**
   * Slide up reveal — for items entering viewport
   */
  slideUp: {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
    transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] },
  } satisfies HTMLMotionProps<'div'>,

  /**
   * Fade in/out
   */
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: 0.2 },
  } satisfies HTMLMotionProps<'div'>,
} as const;

/**
 * Hook returning shared animation props.
 * Use for interactive elements like buttons, cards, and links.
 */
export function useMicroInteractions() {
  return microInteractions;
}
