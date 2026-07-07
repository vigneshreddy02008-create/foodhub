'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { StaggerContainer, StaggerItem } from '@/components/ui/StaggerContainer';
import { microInteractions } from '@/hooks/useMicroInteractions';
import {
  Search,
  MapPin,
  ChevronDown,
  Star,
  Clock,
  Bike,
  SlidersHorizontal,
  Mic,
  Navigation,
  Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { mockRestaurants, getCuisineTypes } from '@/data/mockData';
import { formatPrice, formatDistance } from '@/lib/utils';
import { SORT_OPTIONS } from '@/lib/constants';
import { useGeolocation } from '@/hooks/useGeolocation';

// Cuisine icons
const cuisineIcons: Record<string, string> = {
  Italian: '🍝', Chinese: '🥟', Mexican: '🌮', Indian: '🍛',
  Japanese: '🍣', Thai: '🍜', American: '🍔', Mediterranean: '🥙',
  French: '🥐', Korean: '🥘', Vietnamese: '🍜', 'Middle Eastern': '🧆',
  Pizza: '🍕', Sushi: '🍣', Asian: '🥢', 'Dim Sum': '🥟',
  Vegetarian: '🥗', Vegan: '🌱', Healthy: '🥦', 'Latin American': '🌯',
  Curry: '🍛', Burgers: '🍔', 'Fast Food': '🍟', Bakery: '🥖', Desserts: '🍰',
};

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState('rating');
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const geo = useGeolocation();

  // Compute distance for each restaurant using user's geolocation (no mutation)
  const getRestaurantDistance = (r: typeof mockRestaurants[0]) =>
    geo.isAvailable ? geo.getDistanceTo(r.latitude, r.longitude) : r.distance || 999;

  // Filter & sort restaurants
  let restaurants = [...mockRestaurants].map((r) => ({
    ...r,
    distance: getRestaurantDistance(r),
  }));

  if (selectedCuisine) {
    restaurants = restaurants.filter((r) =>
      r.cuisine_types.some((c) => c.toLowerCase() === selectedCuisine.toLowerCase())
    );
  }

  if (searchQuery) {
    restaurants = restaurants.filter(
      (r) =>
        r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.cuisine_types.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }

  switch (sortBy) {
    case 'rating':
      restaurants.sort((a, b) => b.rating - a.rating);
      break;
    case 'delivery_time':
      restaurants.sort((a, b) => parseInt(a.delivery_time) - parseInt(b.delivery_time));
      break;
    case 'distance':
      restaurants.sort((a, b) => (a.distance || 999) - (b.distance || 999));
      break;
    case 'price_low':
      restaurants.sort((a, b) => a.price_range - b.price_range);
      break;
    case 'price_high':
      restaurants.sort((a, b) => b.price_range - a.price_range);
      break;
  }

  const cuisines = getCuisineTypes();

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      {/* ============ Sticky Top Bar ============ */}
      <div className="sticky top-14 md:top-20 z-30 bg-background/95 backdrop-blur-md border-b border-border">
        {/* Location & Delivery Info */}
        <div className="flex items-center justify-between px-4 py-2">
          <button
            className="flex items-center gap-1.5 text-sm"
            onClick={geo.isLoading ? undefined : geo.requestLocation}
            title="Click to update location"
          >
            {geo.isLoading ? (
              <Loader2 className="w-4 h-4 text-primary animate-spin" />
            ) : (
              <MapPin className="w-4 h-4 text-primary" />
            )}
            <span className="font-semibold text-secondary dark:text-white">{geo.city}</span>
            {geo.isAvailable ? (
              <Navigation className="w-3 h-3 text-green-500" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
            )}
          </button>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span>Deliver in <strong className="text-primary">25-35 min</strong></span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="px-4 pb-3">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search restaurants & dishes..."
              className="pl-10 pr-10 h-11 rounded-2xl bg-muted border-none text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setShowMobileSearch(true)}
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              <Mic className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {showMobileSearch && searchQuery ? (
        /* ============ Search Results ============ */
        <div className="px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">{restaurants.length}</span> results
            </p>
            <button
              onClick={() => { setSearchQuery(''); setShowMobileSearch(false); }}
              className="text-xs text-primary font-medium"
            >
              Clear
            </button>
          </div>
          <RestaurantList restaurants={restaurants} />
        </div>
      ) : (
        <>
          {/* ============ Cuisine Categories (Horizontal Scroll) ============ */}
          <section className="py-4">
            <div className="px-4 mb-3">
              <h2 className="text-lg font-bold text-secondary dark:text-white">What's on your mind?</h2>
            </div>
            <div className="flex gap-3 overflow-x-auto scrollbar-none px-4 snap-x snap-mandatory pb-2 touch-pan-x">
              {cuisines.map((cuisine) => {
                const isSelected = selectedCuisine === cuisine.toLowerCase();
                return (
                  <button
                    key={cuisine}
                    onClick={() => setSelectedCuisine(isSelected ? null : cuisine.toLowerCase())}
                    className="snap-start flex flex-col items-center gap-1.5 min-w-[72px] active:scale-95 transition-transform"
                  >
                    <div
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl transition-all duration-200 ${
                        isSelected
                          ? 'bg-primary shadow-lg shadow-primary/30 scale-105'
                          : 'bg-muted hover:bg-muted/80'
                      }`}
                    >
                      {cuisineIcons[cuisine] || '🍽️'}
                    </div>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap transition-colors ${
                        isSelected ? 'text-primary' : 'text-muted-foreground'
                      }`}
                    >
                      {cuisine}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* ============ Restaurant Listings ============ */}
          <section className="py-2">
            <div className="px-4 mb-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-secondary dark:text-white">
                    {selectedCuisine
                      ? `${selectedCuisine.charAt(0).toUpperCase() + selectedCuisine.slice(1)} Restaurants`
                      : 'All Restaurants'}
                  </h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {restaurants.length} restaurants near you
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {/* Sort */}
                  <select
                    className="text-xs bg-muted border-none rounded-xl px-3 py-2 font-medium text-muted-foreground"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  {/* Filter */}
                  <Sheet>
                    <SheetTrigger
                      render={
                        <Button variant="outline" size="icon" className="rounded-xl w-9 h-9">
                          <SlidersHorizontal className="w-4 h-4" />
                        </Button>
                      }
                    />
                    <SheetContent side="right" className="w-80">
                      <SheetHeader>
                        <SheetTitle>Filters</SheetTitle>
                      </SheetHeader>
                      <div className="py-6">
                        <p className="text-sm text-muted-foreground">Filter options coming soon</p>
                      </div>
                    </SheetContent>
                  </Sheet>
                </div>
              </div>
            </div>

            {/* Restaurant Cards */}
            <div className="px-4 space-y-3">
              {restaurants.length === 0 ? (
                <div className="text-center py-16">
                  <Search className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" />
                  <h3 className="font-semibold text-lg mb-1">No restaurants found</h3>
                  <p className="text-sm text-muted-foreground">Try a different category or search term</p>
                </div>
              ) : (
                <StaggerContainer staggerDelay={0.03} className="space-y-3">
                  {restaurants.map((restaurant) => (
                    <StaggerItem key={restaurant.id}>
                    <Link href={`/restaurant/${restaurant.id}`}>
                      <motion.div
                        className="flex gap-3 p-3 rounded-2xl border border-border bg-card card-shine active:scale-[0.98]"
                        {...microInteractions.lift}
                      >                          <div className="relative w-20 h-20 sm:w-28 sm:h-28 rounded-xl overflow-hidden flex-shrink-0">
                          <div className="absolute inset-0 bg-muted img-placeholder" />
                          <img
                            src={restaurant.banner_image}
                            alt={restaurant.name}
                            className="relative w-full h-full object-cover"
                            loading="lazy"
                          />
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-1.5">
                            <div className="flex items-center gap-1">
                              <span className="text-[10px] text-white font-semibold drop-shadow-sm">Free delivery</span>
                              <span className="text-[9px] text-green-300 font-medium ml-auto">{restaurant.delivery_time} min</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-1">
                            <h3 className="font-bold text-sm md:text-base text-secondary dark:text-white truncate">
                              {restaurant.name}
                            </h3>
                            <div className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-green-500/10 text-green-600 text-xs font-semibold flex-shrink-0 rating-glow">
                              <Star className="w-3 h-3 fill-current" />
                              {restaurant.rating}
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5 truncate">
                            {restaurant.cuisine_types.join(' • ')}
                          </p>
                          <div className="flex items-center gap-2 mt-2 text-[11px] text-muted-foreground">
                            <span className="flex items-center gap-0.5">
                              <Clock className="w-3 h-3" />
                              {restaurant.delivery_time} min
                            </span>
                            <span className="text-muted-foreground/30">•</span>
                            <span className="flex items-center gap-0.5">
                              <Bike className="w-3 h-3" />
                              {formatPrice(restaurant.delivery_fee)}
                            </span>
                            <span className="text-muted-foreground/30">•</span>
                            <span>{'$'.repeat(restaurant.price_range)}</span>
                          </div>
                          <div className="flex items-center gap-2 mt-1.5">
                            {restaurant.is_veg && (
                              <span className="text-[10px] px-2 py-0.5 rounded-full border border-green-500 text-green-600 font-medium">Pure Veg</span>
                            )}
                            {restaurant.is_open ? (
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-green-500/10 text-green-600 font-medium">Open</span>
                            ) : (
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-500/10 text-red-600 font-medium">Closed</span>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    </Link>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              )}
            </div>
          </section>

          {/* ============ Offers Section ============ */}
          <section className="py-6 px-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-secondary dark:text-white">Offers & Deals</h2>
              <button className="text-xs text-primary font-medium">View All</button>
            </div>
            <div className="flex gap-3 overflow-x-auto scrollbar-none snap-x snap-mandatory pb-2 touch-pan-x">
              {[
                { title: '50% OFF', desc: 'First order', code: 'WELCOME50', color: 'from-red-500 to-orange-500' },
                { title: 'Free Delivery', desc: 'Orders above $20', code: 'FREEDEL', color: 'from-green-500 to-emerald-500' },
                { title: '$5 OFF', desc: 'Orders above $30', code: 'SAVE5', color: 'from-blue-500 to-purple-500' },
                { title: '20% Cashback', desc: 'Wallet users', code: 'CASH20', color: 'from-yellow-500 to-orange-500' },
              ].map((offer, i) => (
                <div
                  key={i}
                  className={`snap-start min-w-[200px] bg-gradient-to-br ${offer.color} rounded-2xl p-4 text-white flex-shrink-0`}
                >
                  <p className="text-xl font-extrabold">{offer.title}</p>
                  <p className="text-sm text-white/80 mt-0.5">{offer.desc}</p>
                  <div className="mt-3 inline-block bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1 text-xs font-mono">
                    {offer.code}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}

/* ============ Restaurant List Component ============ */
function RestaurantList({ restaurants }: { restaurants: typeof mockRestaurants }) {
  return (
    <StaggerContainer staggerDelay={0.02} className="space-y-3">
      {restaurants.map((restaurant) => (
        <StaggerItem key={restaurant.id}>
          <Link href={`/restaurant/${restaurant.id}`}>
            <motion.div
              className="flex gap-3 p-3 rounded-2xl border border-border bg-card card-shine active:scale-[0.98]"
              {...microInteractions.lift}
            >
              <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                <div className="absolute inset-0 bg-muted img-placeholder" />
                <img
                  src={restaurant.banner_image}
                  alt={restaurant.name}
                  className="relative w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <h3 className="font-bold text-sm text-secondary dark:text-white truncate">{restaurant.name}</h3>
                  <div className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-green-500/10 text-green-600 text-xs font-semibold flex-shrink-0">
                    <Star className="w-3 h-3 fill-current" />{restaurant.rating}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5 truncate">{restaurant.cuisine_types.join(' • ')}</p>
                <div className="flex items-center gap-2 mt-1.5 text-[11px] text-muted-foreground">
                  <Clock className="w-3 h-3" />{restaurant.delivery_time} min
                  <span className="text-muted-foreground/30">•</span>
                  <Bike className="w-3 h-3" />{formatPrice(restaurant.delivery_fee)}
                </div>
              </div>
            </motion.div>
          </Link>
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}
