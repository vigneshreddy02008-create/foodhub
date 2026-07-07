'use client';

import { Loader2 } from 'lucide-react';
import { AnimatedDiv, AnimatedSpan } from '@/components/ui/AnimatedSection';

interface LoadingScreenProps {
  fullScreen?: boolean;
  message?: string;
}

export function LoadingScreen({
  fullScreen = true,
  message = 'Loading...',
}: LoadingScreenProps) {
  return (
    <AnimatedDiv
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex flex-col items-center justify-center gap-4 ${
        fullScreen ? 'min-h-screen' : 'min-h-[200px]'
      }`}
    >
      <div className="relative">
        <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center">
          <AnimatedSpan
            className="text-white text-3xl font-black"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            F
          </AnimatedSpan>
        </div>
        <AnimatedDiv
          className="absolute -inset-2 rounded-2xl border-2 border-primary/30"
          animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>
      <div className="flex items-center gap-2 text-muted-foreground">
        <Loader2 className="w-4 h-4 animate-spin" />
        <span className="text-sm">{message}</span>
      </div>
    </AnimatedDiv>
  );
}

export function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <LoadingScreen fullScreen={false} message="Loading page..." />
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="rounded-2xl overflow-hidden border border-border bg-card animate-pulse">
      <div className="aspect-[16/9] bg-muted skeleton-shimmer" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-muted rounded w-3/4 skeleton-shimmer" />
        <div className="h-3 bg-muted rounded w-1/2 skeleton-shimmer" />
        <div className="flex gap-2">
          <div className="h-3 bg-muted rounded w-16 skeleton-shimmer" />
          <div className="h-3 bg-muted rounded w-16 skeleton-shimmer" />
        </div>
      </div>
    </div>
  );
}

export function RestaurantCardSkeleton() {
  return (
    <div className="rounded-2xl overflow-hidden border border-border bg-card animate-pulse">
      <div className="aspect-[4/3] bg-muted skeleton-shimmer" />
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between">
          <div className="space-y-2 flex-1">
            <div className="h-5 bg-muted rounded w-3/4 skeleton-shimmer" />
            <div className="h-3 bg-muted rounded w-1/2 skeleton-shimmer" />
          </div>
          <div className="h-8 w-12 bg-muted rounded skeleton-shimmer" />
        </div>
        <div className="flex gap-2">
          <div className="h-3 bg-muted rounded w-20 skeleton-shimmer" />
          <div className="h-3 bg-muted rounded w-20 skeleton-shimmer" />
          <div className="h-3 bg-muted rounded w-20 skeleton-shimmer" />
        </div>
      </div>
    </div>
  );
}
