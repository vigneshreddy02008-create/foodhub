'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, Mic } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AnimatedDiv } from '@/components/ui/AnimatedSection';

export function HeroSection() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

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

      {/* Decorative Circles */}
      <div className="absolute top-20 -right-20 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-accent/10 blur-3xl" />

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
                className="mb-6 px-4 py-1.5 text-sm bg-white/10 text-white border-white/20 backdrop-blur-sm rounded-full"
              >
                🎉 New restaurants added weekly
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
                <span className="text-gradient">Delivered Fast</span>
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
                <div className="flex items-center bg-white rounded-2xl shadow-2xl shadow-black/20 p-1.5">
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
                </div>
              </form>
            </AnimatedDiv>

            {/* Stats */}
            <AnimatedDiv
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center gap-6 sm:gap-10 mt-8 justify-center lg:justify-start"
            >
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-white">500+</div>
                <div className="text-sm text-white/60">Restaurants</div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-white">50K+</div>
                <div className="text-sm text-white/60">Happy Customers</div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-white">30 min</div>
                <div className="text-sm text-white/60">Avg. Delivery</div>
              </div>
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
              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80"
                  alt="Delicious food"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              {/* Floating Cards */}
              <AnimatedDiv
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-6 -left-6 glass rounded-2xl p-4 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                    <span className="text-2xl">🛵</span>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">Free Delivery</div>
                    <div className="text-xs text-white/70">On orders above $20</div>
                  </div>
                </div>
              </AnimatedDiv>

              <AnimatedDiv
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity }}
                className="absolute -top-4 -right-4 glass rounded-2xl p-4 shadow-xl"
              >
                <div className="text-center">
                  <div className="text-2xl">⭐</div>
                  <div className="text-lg font-bold text-white">4.8</div>
                  <div className="text-[10px] text-white/70">Rating</div>
                </div>
              </AnimatedDiv>
            </div>
          </AnimatedDiv>
        </div>
      </div>
    </section>
  );
}
