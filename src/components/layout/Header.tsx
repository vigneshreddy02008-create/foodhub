'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { microInteractions } from '@/hooks/useMicroInteractions';
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  MapPin,
  ChevronDown,
  Heart,
  Bell,
  Sun,
  Moon,
  LogOut,
  Settings,
  Package,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useIsClient } from '@/hooks/useIsClient';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { useSupabaseAuth } from '@/hooks/useSupabaseAuth';
import { useUIStore } from '@/store/uiStore';
import { APP_NAME, MOCK_IMAGES } from '@/lib/constants';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/search', label: 'Search' },
  { href: '/dashboard/user', label: 'My Account' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const isClient = useIsClient();
  const { getItemCount, toggleCart } = useCartStore();
  const { user, isAuthenticated } = useAuthStore();
  const { signOut } = useSupabaseAuth();
  const { isDarkMode, toggleDarkMode, isMobileMenuOpen, setMobileMenuOpen } = useUIStore();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const itemCount = getItemCount();

  if (!isClient) return null;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/80 dark:bg-[#0A0A0F]/80 glass shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
              <span className="text-white font-bold text-sm md:text-base">F</span>
            </div>
            <span className="text-xl md:text-2xl font-extrabold text-secondary dark:text-white">
              {APP_NAME}
            </span>
          </Link>

          {/* Location Selector (Desktop) */}
          <button className="hidden lg:flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
            <MapPin className="w-4 h-4 text-primary" />
            <span>New York, NY</span>
            <ChevronDown className="w-3 h-3" />
          </button>

          {/* Search Bar (Desktop) */}
          <div className="hidden md:flex flex-1 max-w-md mx-4 lg:mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search for restaurants or dishes..."
                className="pl-10 pr-4 h-10 rounded-full bg-muted border-none focus-visible:ring-2 focus-visible:ring-primary/30"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Dark Mode Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full hidden sm:flex"
              onClick={toggleDarkMode}
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </Button>

            {/* Favorites (Desktop) */}
            {isAuthenticated && (
              <Link href="/dashboard/user?tab=favorites">
                <Button variant="ghost" size="icon" className="rounded-full hidden sm:flex">
                  <Heart className="w-5 h-5" />
                </Button>
              </Link>
            )}

            {/* Notifications (Desktop) */}
            {isAuthenticated && (
              <Button variant="ghost" size="icon" className="rounded-full hidden sm:flex relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-primary rounded-full" />
              </Button>
            )}

            {/* Cart */}
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full relative"
              onClick={toggleCart}
            >
              <ShoppingCart className="w-5 h-5" />
              {itemCount > 0 && (
                <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center bg-primary text-primary-foreground text-[10px] font-bold rounded-full">
                  {itemCount}
                </Badge>
              )}
            </Button>

            {/* User Menu */}
            {isAuthenticated && user ? (                    <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button variant="ghost" size="icon" className="rounded-full">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={user.avatar_url || MOCK_IMAGES.avatar} />
                        <AvatarFallback className="bg-primary/10 text-primary text-xs">
                          {user.full_name?.charAt(0) || 'U'}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  }
                />
                <DropdownMenuContent align="end" className="w-56 glass-card">
                  <DropdownMenuLabel>
                    <div className="flex flex-col">
                      <span className="font-medium">{user.full_name}</span>
                      <span className="text-xs text-muted-foreground">{user.email}</span>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <Link href="/dashboard/user">
                    <DropdownMenuItem className="cursor-pointer">
                      <User className="w-4 h-4 mr-2" />
                      My Profile
                    </DropdownMenuItem>
                  </Link>
                  <Link href="/dashboard/user?tab=orders">
                    <DropdownMenuItem className="cursor-pointer">
                      <Package className="w-4 h-4 mr-2" />
                      My Orders
                    </DropdownMenuItem>
                  </Link>
                  <Link href="/dashboard/user?tab=favorites">
                    <DropdownMenuItem className="cursor-pointer">
                      <Heart className="w-4 h-4 mr-2" />
                      Favorites
                    </DropdownMenuItem>
                  </Link>
                  <Link href="/dashboard/user?tab=settings">
                    <DropdownMenuItem className="cursor-pointer">
                      <Settings className="w-4 h-4 mr-2" />
                      Settings
                    </DropdownMenuItem>
                  </Link>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={signOut} className="text-destructive cursor-pointer">
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link href="/login">
                <Button
                  variant="default"
                  size="sm"
                  className="rounded-full bg-gradient-primary hover:opacity-90 text-white font-medium hidden sm:flex"
                >
                  Login
                </Button>
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full lg:hidden"
              onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>
      </div>        {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-border bg-white dark:bg-[#0A0A0F]"
          >
            <div className="px-3 py-3 space-y-2">
              {/* Mobile Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search for restaurants or dishes..."
                  className="pl-10 rounded-full bg-muted border-none"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Mobile Location */}
              <button className="flex items-center gap-2 text-sm text-muted-foreground py-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span>New York, NY</span>
              </button>

              {/* Mobile Nav Links */}                  <nav className="space-y-0.5">
                {navLinks.map((link) => (
                  <motion.div
                    key={link.href}
                    whileHover={{ x: 4 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  >
                  <Link
                    href={link.href}
                    className="block px-3 py-3 rounded-xl text-sm font-medium hover:bg-muted transition-colors active:bg-muted/80"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Mobile Auth */}
              {!isAuthenticated && (
                <div className="flex gap-2 pt-2">
                  <Link href="/login" className="flex-1" onClick={() => setMobileMenuOpen(false)}>
                    <Button className="w-full rounded-full bg-gradient-primary">Login</Button>
                  </Link>
                  <Link href="/register" className="flex-1" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="outline" className="w-full rounded-full">
                      Sign Up
                    </Button>
                  </Link>
                </div>
              )}

              {/* Mobile Dark Mode */}
              <button
                onClick={toggleDarkMode}
                className="flex items-center gap-3 w-full px-3 py-3 rounded-xl text-sm font-medium hover:bg-muted transition-colors active:bg-muted/80"
              >
                {isDarkMode ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
                {isDarkMode ? 'Light Mode' : 'Dark Mode'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
