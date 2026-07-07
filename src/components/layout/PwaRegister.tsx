'use client';

import { useEffect } from 'react';

export function PwaRegister() {
  useEffect(() => {
    if (!('serviceWorker' in navigator)) {
      console.log('❌ FoodHub PWA: Service Worker not supported');
      return;
    }

    // Register service worker
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        console.log('🚀 FoodHub PWA: Service Worker registered', registration.scope);

        // Check for updates
        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;
          if (!newWorker) return;

          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              // Build toast imperatively to keep closure reference to newWorker
              const toast = document.createElement('div');
              toast.className = 'pwa-update-toast';

              const message = document.createElement('span');
              message.textContent = 'New version available';

              const btn = document.createElement('button');
              btn.className = 'pwa-update-btn';
              btn.textContent = 'Update';
              btn.addEventListener('click', () => {
                toast.remove();
                newWorker.postMessage({ type: 'SKIP_WAITING' });
              });

              toast.appendChild(message);
              toast.appendChild(btn);
              document.body.appendChild(toast);

              // Auto-dismiss after 30s
              setTimeout(() => {
                if (document.body.contains(toast)) toast.remove();
              }, 30000);
            }
          });
        });
      })
      .catch((error) => {
        console.error('❌ FoodHub PWA: Service Worker registration failed', error);
      });

    // Handle controller change
    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!refreshing) {
        refreshing = true;
        window.location.reload();
      }
    });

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
