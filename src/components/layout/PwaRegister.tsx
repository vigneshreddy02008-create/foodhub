'use client';

import { useEffect } from 'react';

export function PwaRegister() {
  useEffect(() => {
    // Register service worker
    if ('serviceWorker' in navigator) {
      // Wait for the page to load before registering
      window.addEventListener('load', () => {
        navigator.serviceWorker
          .register('/sw.js')
          .then((registration) => {
            console.log('🚀 FoodHub PWA: Service Worker registered', registration.scope);

            // Check for updates
            registration.addEventListener('updatefound', () => {
              const newWorker = registration.installing;
              if (newWorker) {
                newWorker.addEventListener('statechange', () => {
                  if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                    // New version available
                    if (confirm('A new version of FoodHub is available. Update now?')) {
                      newWorker.postMessage({ type: 'SKIP_WAITING' });
                      window.location.reload();
                    }
                  }
                });
              }
            });
          })
          .catch((error) => {
            console.error('❌ FoodHub PWA: Service Worker registration failed', error);
          });
      });

      // Handle controller change (after skipWaiting)
      let refreshing = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!refreshing) {
          refreshing = true;
          window.location.reload();
        }
      });
    } else {
      console.log('❌ FoodHub PWA: Service Worker not supported');
    }

    // Listen for online/offline events
    const handleOnline = () => {
      document.documentElement.classList.remove('offline');
    };
    const handleOffline = () => {
      document.documentElement.classList.add('offline');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Set initial state
    if (!navigator.onLine) {
      document.documentElement.classList.add('offline');
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return null;
}
