'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Home, Search, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
          className="w-24 h-24 rounded-3xl bg-gradient-primary flex items-center justify-center mx-auto mb-6"
        >
          <span className="text-white text-5xl font-black">F</span>
        </motion.div>
        <h1 className="text-6xl font-extrabold text-secondary dark:text-white mb-2">404</h1>
        <p className="text-xl text-muted-foreground mb-6">
          Oops! This page doesn't exist.
        </p>
        <p className="text-sm text-muted-foreground mb-8">
          The page you're looking for might have been removed or is temporarily unavailable.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link href="/">
            <Button className="rounded-xl bg-gradient-primary gap-2">
              <Home className="w-4 h-4" />
              Go Home
            </Button>
          </Link>
          <Link href="/search">
            <Button variant="outline" className="rounded-xl gap-2">
              <Search className="w-4 h-4" />
              Search Food
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
