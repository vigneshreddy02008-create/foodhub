'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search, MapPin, Mic, Sparkles, ChefHat, Timer, Star } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AnimatedDiv } from '@/components/ui/AnimatedSection';

// Floating food particles for hero background
const foodParticles = [
  { emoji: '🍕', x: '10%', y: '20%', delay: 0, class: 'animate-food-1' },
  { emoji: '🍔', x: '85%', y: '15%', delay: 0.5, class: 'animate-food-2' },
  { emoji: '🌮', x: '15%', y: '70%', delay: 1, class: 'animate-food-3' },
  { emoji: '🍣', x: '75%', y: '60%', delay: 1.5, class: 'animate-food-1' },
  { emoji: '🥗', x: '90%', y: '80%', delay: 2, class: 'animate-food-2' },
  { emoji: '🍝', x: '5%', y: '45%', delay: 0.8, class: 'animate-food-3' },
  { emoji: '🧁', x: '60%', y: '10%', delay: 1.2, class: 'animate-food-1' },
  { emoji: '🥑', x: '45%', y: '85%', delay: 0.3, class: 'animate-food-2' },
];

export function HeroSection() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  // Cycle through taglines
  const taglines = [
    'Delivered Fast',
    'Always Fresh',
    'Made with Love',
  ];
  const [taglineIndex, setTaglineIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % taglines.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [taglines.length]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <section className="relative min-h-[600px] md:min-h-[700px] flex items-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-hero" />

      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 animate-gradient-shift" />

      {/* Glow orbs */}
      <div className="absolute top-20 -right-20 w-96 h-96 rounded-full bg-primary/15 blur-3xl animate-glow-pulse" style={{ animationDelay: '0s' }} />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-accent/15 blur-3xl animate-glow-pulse" style={{ animationDelay: '1.5s' }} />
      <div className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full bg-purple-500/10 blur-3xl animate-glow-pulse" style={{ animationDelay: '3s' }} />

      {/* Floating food particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {foodParticles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute text-3xl md:text-4xl opacity-30"
            style={{ left: p.x, top: p.y }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.3, scale: 1 }}
            transition={{ delay: p.delay, duration: 0.8 }}
          >
            <div className={p.class}>{p.emoji}</div>
          </motion.div>
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <AnimatedDiv
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge
                variant="outline"
                className="mb-6 px-4 py-1.5 text-sm bg-white/10 text-white border-white/20 backdrop-blur-sm rounded-full inline-flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                New restaurants added weekly
              </Badge>
            </AnimatedDiv>

            <AnimatedDiv
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6"
            >
              <h1>
                Your Favorite Food,
                <br />
                <span className="relative inline-block">
                  <span className="text-gradient animate-gradient-shift" style={{ backgroundSize: '200% 200%' }}>
                    {taglines[taglineIndex]}
                  </span>
                  <span className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent rounded-full opacity-60" />
                </span>
              </h1>
            </AnimatedDiv>

            <AnimatedDiv
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-white/70 max-w-lg mx-auto lg:mx-0 mb-8"
            >
              <p>
                Order from the best local restaurants with easy tracking and fast delivery right to your doorstep.
              </p>
            </AnimatedDiv>

            {/* Search Bar */}
            <AnimatedDiv
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative max-w-xl mx-auto lg:mx-0"
            >
              <form onSubmit={handleSearch}>
                <motion.div
                  className="flex items-center bg-white rounded-2xl shadow-2xl shadow-black/20 p-1.5"
                  whileHover={{ boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <div className="flex items-center gap-2 pl-4 pr-2 border-r border-gray-200">
                    <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm font-medium text-gray-700 whitespace-nowrap hidden sm:inline">
                      New York
                    </span>
                  </div>
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      placeholder="Search for restaurants or dishes..."
                      className="border-0 pl-10 pr-10 h-12 bg-transparent text-gray-800 placeholder:text-gray-400 focus-visible:ring-0 text-base"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <button
                      type="button"
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-2 hover:bg-gray-100 rounded-full transition-colors"
                      aria-label="Voice search"
                    >
                      <Mic className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>
                  <Button
                    type="submit"
                    className="h-11 px-6 rounded-xl bg-gradient-primary hover:opacity-90 text-white font-medium ml-1"
                  >
                    <Search className="w-4 h-4 sm:hidden" />
                    <span className="hidden sm:inline">Search</span>
                  </Button>
                </motion.div>
              </form>
            </AnimatedDiv>

            {/* Stats */}
            <AnimatedDiv
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center gap-6 sm:gap-10 mt-8 justify-center lg:justify-start"
            >
              {[
                { value: '500+', label: 'Restaurants', icon: ChefHat },
                { value: '50K+', label: 'Happy Customers', icon: Star },
                { value: '30 min', label: 'Avg. Delivery', icon: Timer },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  whileHover={{ y: -2, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <div className="flex items-center gap-1.5 justify-center">
                    <stat.icon className="w-4 h-4 text-primary" />
                    <div className="text-2xl sm:text-3xl font-bold text-white">
                      {stat.value}
                    </div>
                  </div>
                  <div className="text-sm text-white/60">{stat.label}</div>
                </motion.div>
              ))}
            </AnimatedDiv>
          </div>

          {/* Right Image */}
          <AnimatedDiv
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block relative"
          >
            <div className="relative">
              {/* Main Image with parallax effect */}
              <motion.div
                className="relative rounded-3xl overflow-hidden shadow-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <img
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80"
                  alt="Delicious food"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

                {/* Overlay text on image */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="price-chip inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-white text-xs">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    2,500+ orders today
                  </div>
                </div>
              </motion.div>

              {/* Floating Cards */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-6 -left-6 glass rounded-2xl p-4 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <motion.div
                    className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center"
                    animate={{ rotate: [0, -10, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <span className="text-2xl">🛵</span>
                  </motion.div>
                  <div>
                    <div className="text-sm font-semibold text-white">Free Delivery</div>
                    <div className="text-xs text-white/70">On orders above $20</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 glass rounded-2xl p-4 shadow-xl"
              >
                <div className="text-center">
                  <motion.div
                    className="text-2xl"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    ⭐
                  </motion.div>
                  <div className="text-lg font-bold text-white">4.8</div>
                  <div className="text-[10px] text-white/70">Rating</div>
                </div>
              </motion.div>

              {/* Third floating card - price */}
              <motion.div
                animate={{ y: [0, -8, 0], x: [0, 4, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-1/3 -left-8 glass rounded-2xl p-3 shadow-xl"
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">🔥</span>
                  <div>
                    <div className="text-sm font-bold text-white">50% OFF</div>
                    <div className="text-[10px] text-white/70">First order</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </AnimatedDiv>
        </div>
      </div>
    </section>
  );
}
