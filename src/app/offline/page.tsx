'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { WifiOff, RefreshCw, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function OfflinePage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
          className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mx-auto mb-6"
        >
          <WifiOff className="w-12 h-12 text-muted-foreground" />
        </motion.div>

        <h1 className="text-3xl font-bold text-secondary dark:text-white mb-3">
          You're Offline
        </h1>
        <p className="text-muted-foreground mb-2">
          No internet connection detected.
        </p>
        <p className="text-sm text-muted-foreground mb-8">
          Please check your connection and try again. Some previously viewed pages may still be available.
        </p>

        <div className="flex flex-wrap gap-3 justify-center">
          <Button
            onClick={() => window.location.reload()}
            className="rounded-xl bg-gradient-primary gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </Button>
          <Link href="/">
            <Button variant="outline" className="rounded-xl gap-2">
              <Home className="w-4 h-4" />
              Go Home
            </Button>
          </Link>
        </div>

        <div className="mt-12 p-6 rounded-2xl border border-border bg-card">
          <h3 className="font-semibold text-sm mb-3 text-secondary dark:text-white">
            Available Offline
          </h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              Previously viewed restaurant pages
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              Order tracking (cached orders)
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              Your profile and settings
            </li>
          </ul>
        </div>
      </motion.div>
    </div>
  );
}
