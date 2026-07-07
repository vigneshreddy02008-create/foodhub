'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Home, Search, Package, User, ShoppingCart } from 'lucide-react';
import { useIsClient } from '@/hooks/useIsClient';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { Badge } from '@/components/ui/badge';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/search', label: 'Search', icon: Search },
  { href: '/checkout', label: 'Cart', icon: ShoppingCart, showBadge: true },
  { href: '/dashboard/user', label: 'Orders', icon: Package, requireAuth: true },
  { href: '/login', label: 'Profile', icon: User, hideWhenAuth: true },
  { href: '/dashboard/user', label: 'Profile', icon: User, requireAuth: true },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const isClient = useIsClient();
  const { getItemCount } = useCartStore();
  const { isAuthenticated } = useAuthStore();

  if (!isClient) return null;

  const itemCount = getItemCount();

  // Don't show on auth pages, checkout, etc.
  const hideOnPaths = ['/login', '/register', '/forgot-password', '/otp-verification', '/checkout'];
  if (hideOnPaths.some((p) => pathname === p || pathname.startsWith(p + '/'))) return null;

  const filteredNav = navItems.filter((item) => {
    if (item.requireAuth && !isAuthenticated) return false;
    if (item.hideWhenAuth && isAuthenticated) return false;
    return true;
  });

  // Deduplicate: if authenticated, use the last profile item
  const finalNav = isAuthenticated
    ? filteredNav.filter((item) => !item.hideWhenAuth)
    : filteredNav.filter((item) => !item.requireAuth);

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-background/95 backdrop-blur-lg border-t border-border"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="flex items-center justify-around h-16 px-1">
        {finalNav.map((item) => {
          const isActive = item.href === '/'
            ? pathname === '/'
            : pathname.startsWith(item.href);

          return (
            <Link
              key={`${item.href}-${item.label}`}
              href={item.href}
              className="relative flex flex-col items-center justify-center min-w-[56px] h-full active:scale-95 transition-transform"
            >
              <div className="relative">
                {item.showBadge && itemCount > 0 ? (
                  <>
                    <div className={`p-1.5 rounded-xl transition-colors ${
                      isActive ? 'bg-primary/10' : ''
                    }`}>
                      <item.icon
                        className={`w-5 h-5 transition-colors ${
                          isActive ? 'text-primary' : 'text-muted-foreground'
                        }`}
                      />
                    </div>
                    <Badge className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 p-0 flex items-center justify-center bg-primary text-primary-foreground text-[8px] font-bold rounded-full border-2 border-background">
                      {itemCount > 9 ? '9+' : itemCount}
                    </Badge>
                  </>
                ) : (
                  <div className={`p-1.5 rounded-xl transition-colors ${
                    isActive ? 'bg-primary/10' : ''
                  }`}>
                    <item.icon
                      className={`w-5 h-5 transition-colors ${
                        isActive ? 'text-primary' : 'text-muted-foreground'
                      }`}
                    />
                  </div>
                )}
              </div>
              <span
                className={`text-[10px] mt-0.5 font-medium transition-colors ${
                  isActive ? 'text-primary font-semibold' : 'text-muted-foreground'
                }`}
              >
                {item.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="bottomNavIndicator"
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 rounded-full bg-primary"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
