'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  MessageCircle,
  Camera,
  Play,
  Apple,
  Smartphone,
  ArrowUpRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { APP_NAME } from '@/lib/constants';

const footerLinks = {
  company: [
    { label: 'About Us', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Press', href: '#' },
    { label: 'Investor Relations', href: '#' },
  ],
  forFoodies: [
    { label: 'Code of Conduct', href: '#' },
    { label: 'Community', href: '#' },
    { label: 'Blogger Help', href: '#' },
    { label: 'Developers', href: '#' },
    { label: 'Mobile Apps', href: '#' },
  ],
  forRestaurants: [
    { label: 'Partner With Us', href: '#' },
    { label: 'Apps For You', href: '#' },
    { label: 'Restaurant Dashboard', href: '/dashboard/restaurant' },
    { label: 'Business Blog', href: '#' },
  ],
  learnMore: [
    { label: 'Privacy', href: '#' },
    { label: 'Security', href: '#' },
    { label: 'Terms', href: '#' },
    { label: 'Sitemap', href: '#' },
    { label: 'Help & Support', href: '#' },
  ],
};

const socialLinks = [
  { icon: MessageCircle, href: '#', label: 'Facebook' },
  { icon: Globe, href: '#', label: 'Twitter' },
  { icon: Camera, href: '#', label: 'Instagram' },
  { icon: Play, href: '#', label: 'Youtube' },
];

export function Footer() {
  return (
    <footer className="bg-secondary dark:bg-[#0A0A0F] text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-2">Stay in the loop</h3>
              <p className="text-white/60 text-sm">
                Get the latest updates on new restaurants, exclusive offers, and food trends.
              </p>
            </div>
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <Input
                  placeholder="Enter your email"
                  className="pl-10 h-12 bg-white/10 border-white/20 text-white placeholder:text-white/40 rounded-xl focus-visible:ring-primary"
                />
              </div>
              <Button className="h-12 px-6 rounded-xl bg-gradient-primary hover:opacity-90 text-white font-medium">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-xl bg-gradient-primary flex items-center justify-center">
                <span className="text-white font-bold text-sm">F</span>
              </div>
              <span className="text-xl font-extrabold">{APP_NAME}</span>
            </Link>
            <p className="text-white/60 text-sm mb-4">
              Delicious food delivered to your doorstep. Order from the best local restaurants.
            </p>
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([key, links]) => (
            <div key={key}>
              <h4 className="font-semibold text-sm uppercase tracking-wider text-white/80 mb-4">
                {key.replace(/([A-Z])/g, ' $1').replace(/^./, (s) => s.toUpperCase())}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-white/60 hover:text-primary transition-colors text-sm flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Download App Section */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <span className="text-sm text-white/60">Download the app:</span>
              <div className="flex gap-3">
                <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 transition-colors">
                  <Apple className="w-5 h-5" />
                  <div className="text-left">
                    <div className="text-[10px] text-white/60">Download on</div>
                    <div className="text-sm font-semibold">App Store</div>
                  </div>
                </button>
                <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 transition-colors">
                  <Smartphone className="w-5 h-5" />
                  <div className="text-left">
                    <div className="text-[10px] text-white/60">Get it on</div>
                    <div className="text-sm font-semibold">Google Play</div>
                  </div>
                </button>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-white/40">
              <span>&copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
