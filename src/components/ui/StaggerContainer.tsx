'use client';

import { motion, type Variants, type HTMLMotionProps } from 'framer-motion';
import { ReactNode } from 'react';

// ============ Stagger Container ============

interface StaggerContainerProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  staggerDelay?: number;
  staggerChildren?: number;
  once?: boolean;
}

const containerVariants = (staggerChildren: number): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren,
      delayChildren: 0.05,
    },
  },
});

/**
 * Parent wrapper for stagger animations.
 * Children should use StaggerItem or any motion element with matching variants.
 *
 * @example
 * <StaggerContainer>
 *   <StaggerItem>Item 1</StaggerItem>
 *   <StaggerItem>Item 2</StaggerItem>
 * </StaggerContainer>
 */
export function StaggerContainer({
  children,
  staggerDelay = 0.05,
  once = true,
  className,
  ...props
}: StaggerContainerProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView={once ? 'visible' : 'visible'}
      animate="visible"
      viewport={{ once, margin: '-30px' }}
      variants={containerVariants(staggerDelay)}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// ============ Stagger Item ============

interface StaggerItemProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  /**
   * Animation direction for entrance
   */
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade';
  /**
   * If true, the item will scale in as well
   */
  scale?: boolean;
}

const itemVariants = (
  direction: StaggerItemProps['direction'] = 'up',
  scale = false
): Variants => {
  const offsets: Record<string, { x?: number; y?: number }> = {
    up: { y: 20 },
    down: { y: -20 },
    left: { x: 20 },
    right: { x: -20 },
    fade: {},
  };

  const offset = offsets[direction || 'up'];

  return {
    hidden: {
      opacity: 0,
      ...offset,
      scale: scale ? 0.95 : 1,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  };
};

/**
 * A single animated item within a StaggerContainer.
 * Each item animates in sequentially with a delay based on its position.
 */
export function StaggerItem({
  children,
  direction = 'up',
  scale = false,
  className,
  ...props
}: StaggerItemProps) {
  return (
    <motion.div
      variants={itemVariants(direction, scale)}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
