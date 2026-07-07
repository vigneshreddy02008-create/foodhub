'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { WifiOff, RefreshCw, Home, Clock, UtensilsCrossed, ShoppingBag, Wifi, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface CachedOrder {
  id: string;
  restaurantName?: string;
  items?: Array<{ name: string; quantity: number; price: number }>;
  total?: number;
  status?: string;
  createdAt?: string;
}

export default function OfflinePage() {
  const [cachedOrders, setCachedOrders] = useState<CachedOrder[]>([]);
  const [isOnline, setIsOnline] = useState(false);

  useEffect(() => {
    setIsOnline(navigator.onLine);

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Try to get cached orders from service worker
    if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage({ type: 'GET_CACHED_ORDERS' });

      const handleMessage = (event: MessageEvent) => {
        if (event.data?.type === 'CACHED_ORDERS') {
          setCachedOrders(event.data.orders || []);
        }
      };

      navigator.serviceWorker.addEventListener('message', handleMessage);

      return () => {
        window.removeEventListener('online', handleOnline);
        window.removeEventListener('offline', handleOffline);
        navigator.serviceWorker.removeEventListener('message', handleMessage);
      };
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Show online success state briefly when coming back online
  if (isOnline) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-background">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
            className="w-24 h-24 rounded-full bg-green-50 dark:bg-green-900/20 flex items-center justify-center mx-auto mb-6"
          >
            <Wifi className="w-12 h-12 text-green-500" />
          </motion.div>

          <h1 className="text-3xl font-bold text-secondary dark:text-white mb-3">
            You&apos;re Back Online!
          </h1>
          <p className="text-muted-foreground mb-8">
            Your connection has been restored. You can continue browsing and ordering.
          </p>

          <Link href="/">
            <Button className="rounded-xl bg-gradient-primary gap-2">
              <Home className="w-4 h-4" />
              Go Home
            </Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md w-full"
      >
        {/* Animated offline icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
          className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mx-auto mb-6"
        >
          <motion.div
            animate={{ rotate: [0, -10, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          >
            <WifiOff className="w-12 h-12 text-muted-foreground" />
          </motion.div>
        </motion.div>

        <h1 className="text-3xl font-bold text-secondary dark:text-white mb-3">
          You&apos;re Offline
        </h1>
        <p className="text-muted-foreground mb-2">
          No internet connection detected.
        </p>
        <p className="text-sm text-muted-foreground mb-8">
          Don&apos;t worry! You can still browse some previously viewed content.
        </p>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-3 justify-center mb-8">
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

        {/* Cached orders section */}
        {cachedOrders.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-6"
          >
            <h3 className="font-semibold text-sm text-secondary dark:text-white mb-3 text-left flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Your Recent Orders (Offline)
            </h3>
            <div className="space-y-2">
              {cachedOrders.map((order, index) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <Card className="border-border/50 hover:border-border transition-colors">
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                            <ShoppingBag className="w-4 h-4 text-primary" />
                          </div>
                          <div className="text-left">
                            <p className="text-sm font-medium text-secondary dark:text-white">
                              {order.restaurantName || 'Order'}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {order.items?.length || 0} items
                            </p>
                          </div>
                        </div>
                        <Badge
                          variant={order.status === 'delivered' ? 'secondary' : 'default'}
                          className="text-xs"
                        >
                          {order.status || 'Placed'}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Offline capabilities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="p-6 rounded-2xl border border-border bg-card"
        >
          <h3 className="font-semibold text-sm mb-3 text-secondary dark:text-white text-left flex items-center gap-2">
            <UtensilsCrossed className="w-4 h-4" />
            Available Offline
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2 text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
              Previously viewed restaurant pages & menus
            </li>
            <li className="flex items-center gap-2 text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
              Your order history and tracking
            </li>
            <li className="flex items-center gap-2 text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
              Saved addresses and profile info
            </li>
            <li className="flex items-center gap-2 text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
              Home screen app (PWA) - install for best experience
            </li>
          </ul>

          {/* PWA Install hint */}
          <div className="mt-4 p-3 bg-muted rounded-xl">
            <p className="text-xs text-muted-foreground flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              For full offline access,{' '}
              <Link href="/" className="text-primary hover:underline font-medium">
                install the FoodHub app
              </Link>
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
