'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Share2, Plus } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function PwaInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const checkIfInstalled = useCallback(() => {
    // Check if already in standalone mode (PWA is installed)
    if (window.matchMedia('(display-mode: standalone)').matches ||
        (window.navigator as any).standalone === true) {
      setIsInstalled(true);
      return true;
    }
    return false;
  }, []);

  const isIOSDevice = useCallback(() => {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }, []);

  useEffect(() => {
    if (checkIfInstalled()) return;

    const iOS = isIOSDevice();
    setIsIOS(iOS);

    // Check if user has dismissed before
    const dismissedBefore = localStorage.getItem('pwa-install-dismissed');
    if (dismissedBefore) {
      const dismissedTime = parseInt(dismissedBefore, 10);
      // Re-prompt after 7 days
      if (Date.now() - dismissedTime < 7 * 24 * 60 * 60 * 1000) {
        setDismissed(true);
        return;
      }
    }

    // Handle the beforeinstallprompt event (Android/Chrome)
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      // Show prompt after a short delay
      setTimeout(() => setShowPrompt(true), 5000);
    };

    // For iOS, show custom instructions
    if (iOS) {
      // Show prompt after a delay for iOS users
      setTimeout(() => setShowPrompt(true), 8000);
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    // Detect when app gets installed
    window.addEventListener('appinstalled', () => {
      setIsInstalled(true);
      setShowPrompt(false);
      localStorage.removeItem('pwa-install-dismissed');
    });

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, [checkIfInstalled, isIOSDevice]);

  const handleInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
        setShowPrompt(false);
      }
      setDeferredPrompt(null);
    }
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    setDismissed(true);
    localStorage.setItem('pwa-install-dismissed', Date.now().toString());
  };

  if (isInstalled || dismissed || !showPrompt) return null;

  return (
    <AnimatePresence>
      {showPrompt && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed bottom-20 left-4 right-4 z-50 max-w-md mx-auto"
        >
          <div className="relative bg-card border border-border rounded-2xl shadow-2xl p-4 backdrop-blur-sm">
            {/* Close button */}
            <button
              onClick={handleDismiss}
              className="absolute -top-2 -right-2 w-7 h-7 bg-muted rounded-full flex items-center justify-center hover:bg-muted-foreground/20 transition-colors"
              aria-label="Dismiss"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>

            <div className="flex items-start gap-3">
              {/* App icon */}
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center shrink-0 shadow-lg">
                <span className="text-white font-bold text-lg">F</span>
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm text-secondary dark:text-white">
                  Install FoodHub
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {isIOS
                    ? 'Add to your home screen for the best experience'
                    : 'Install our app for faster ordering'}
                </p>

                {/* iOS instructions */}
                {isIOS && (
                  <div className="mt-2 p-2 bg-muted rounded-lg">
                    <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                      <Share2 className="w-3.5 h-3.5 shrink-0" />
                      Tap the Share button
                      <Plus className="w-3.5 h-3.5 shrink-0 ml-1" />
                      then &ldquo;Add to Home Screen&rdquo;
                    </p>
                  </div>
                )}
              </div>

              {/* Install button (Chrome/Android only) */}
              {!isIOS && deferredPrompt && (
                <button
                  onClick={handleInstall}
                  className="shrink-0 px-4 py-2 bg-gradient-primary text-white text-sm font-medium rounded-xl hover:shadow-lg hover:shadow-primary/25 transition-all duration-200 active:scale-95"
                >
                  <span className="flex items-center gap-1.5">
                    <Download className="w-4 h-4" />
                    Install
                  </span>
                </button>
              )}
            </div>

            {/* Small "Not now" text link */}
            <button
              onClick={handleDismiss}
              className="mt-2 w-full text-center text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Not now
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
