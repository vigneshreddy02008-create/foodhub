'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { StaggerContainer, StaggerItem } from '@/components/ui/StaggerContainer';
import { microInteractions } from '@/hooks/useMicroInteractions';
import {
  Search,
  SlidersHorizontal,
  X,
  Star,
  Clock,
  MapPin,
  Bike,
  Mic,
  Filter,
  ChevronDown,
  Navigation,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { mockRestaurants, getCuisineTypes } from '@/data/mockData';
import { formatPrice, formatDistance } from '@/lib/utils';
import { CUISINE_TYPES, SORT_OPTIONS } from '@/lib/constants';
import { useGeolocation } from '@/hooks/useGeolocation';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams.get('q') || '';
  const initialCuisine = searchParams.get('cuisine') || '';

  const [query, setQuery] = useState(initialQuery);
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>(
    initialCuisine ? [initialCuisine] : []
  );
  const [selectedPriceRange, setSelectedPriceRange] = useState<number[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [isVegOnly, setIsVegOnly] = useState(false);
  const [isOpenOnly, setIsOpenOnly] = useState(false);
  const [sortBy, setSortBy] = useState('rating');
  const [isListening, setIsListening] = useState(false);
  const geo = useGeolocation();

  // Compute distance for each restaurant using user's geolocation (no mutation)
  const getRestaurantDistance = (r: typeof mockRestaurants[0]) =>
    geo.isAvailable ? geo.getDistanceTo(r.latitude, r.longitude) : r.distance || 999;

  const restaurantsWithDistance = mockRestaurants.map((r) => ({
    ...r,
    distance: getRestaurantDistance(r),
  }));

  const filteredRestaurants = restaurantsWithDistance.filter((r) => {
    const matchesQuery =
      r.name.toLowerCase().includes(query.toLowerCase()) ||
      r.cuisine_types.some((c) => c.toLowerCase().includes(query.toLowerCase())) ||
      r.description.toLowerCase().includes(query.toLowerCase());

    const matchesCuisine =
      selectedCuisines.length === 0 ||
      r.cuisine_types.some((c) => selectedCuisines.includes(c));

    const matchesPrice =
      selectedPriceRange.length === 0 ||
      selectedPriceRange.includes(r.price_range);

    const matchesRating = r.rating >= minRating;
    const matchesVeg = isVegOnly ? r.is_veg : true;
    const matchesOpen = isOpenOnly ? r.is_open : true;

    return matchesQuery && matchesCuisine && matchesPrice && matchesRating && matchesVeg && matchesOpen;
  });

  const sortedRestaurants = [...filteredRestaurants].sort((a, b) => {
    switch (sortBy) {
      case 'rating': return b.rating - a.rating;
      case 'delivery_time': return parseInt(a.delivery_time) - parseInt(b.delivery_time);
      case 'distance': return (a.distance || 999) - (b.distance || 999);
      case 'price_low': return a.price_range - b.price_range;
      case 'price_high': return b.price_range - a.price_range;
      default: return 0;
    }
  });

  const toggleCuisine = (cuisine: string) => {
    setSelectedCuisines((prev) =>
      prev.includes(cuisine) ? prev.filter((c) => c !== cuisine) : [...prev, cuisine]
    );
  };

  const togglePriceRange = (range: number) => {
    setSelectedPriceRange((prev) =>
      prev.includes(range) ? prev.filter((r) => r !== range) : [...prev, range]
    );
  };

  const clearFilters = () => {
    setQuery('');
    setSelectedCuisines([]);
    setSelectedPriceRange([]);
    setMinRating(0);
    setIsVegOnly(false);
    setIsOpenOnly(false);
    setSortBy('rating');
  };

  const handleVoiceSearch = () => {
    if ('webkitSpeechRecognition' in window) {
      setIsListening(true);
      // Mock voice search - in production use actual Web Speech API
      setTimeout(() => {
        setIsListening(false);
        setQuery('pizza');
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Search Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-secondary dark:text-white mb-3 sm:mb-4">
            Search Restaurants & Food
          </h1>
          <div className="flex gap-2 sm:gap-3">
            <div className="relative flex-1 max-w-2xl">
              <Search className="absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
              <Input
                placeholder="Search restaurants, cuisines..."
                className="pl-10 sm:pl-12 pr-10 sm:pr-12 h-12 sm:h-14 rounded-xl sm:rounded-2xl text-sm sm:text-base"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 p-1.5 sm:p-2 hover:bg-muted rounded-full transition-colors"
                onClick={handleVoiceSearch}
              >
                <Mic className={`w-4 h-4 sm:w-5 sm:h-5 ${isListening ? 'text-primary animate-pulse' : 'text-muted-foreground'}`} />
              </button>
            </div>

            {/* Filter Sheet (Mobile/Tablet) */}
            <Sheet>
              <SheetTrigger
                render={
                  <Button variant="outline" className="h-12 sm:h-14 px-3 sm:px-5 rounded-xl sm:rounded-2xl gap-1.5 sm:gap-2">
                    <SlidersHorizontal className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span className="hidden sm:inline">Filters</span>
                  </Button>
                }
              />
              <SheetContent side="left" className="w-[85vw] sm:w-80 max-w-sm">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="py-6 space-y-6">
                  {/* Filters content */}
                  <FilterContent
                    selectedCuisines={selectedCuisines}
                    toggleCuisine={toggleCuisine}
                    selectedPriceRange={selectedPriceRange}
                    togglePriceRange={togglePriceRange}
                    minRating={minRating}
                    setMinRating={setMinRating}
                    isVegOnly={isVegOnly}
                    setIsVegOnly={setIsVegOnly}
                    isOpenOnly={isOpenOnly}
                    setIsOpenOnly={setIsOpenOnly}
                    clearFilters={clearFilters}
                  />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Filters Sidebar (Desktop) */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24 glass-card rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Filters</h3>
                <button onClick={clearFilters} className="text-xs text-primary hover:underline">
                  Clear all
                </button>
              </div>
              <FilterContent
                selectedCuisines={selectedCuisines}
                toggleCuisine={toggleCuisine}
                selectedPriceRange={selectedPriceRange}
                togglePriceRange={togglePriceRange}
                minRating={minRating}
                setMinRating={setMinRating}
                isVegOnly={isVegOnly}
                setIsVegOnly={setIsVegOnly}
                isOpenOnly={isOpenOnly}
                setIsOpenOnly={setIsOpenOnly}
                clearFilters={clearFilters}
              />
            </div>
          </div>

          {/* Results */}
          <div className="flex-1">
            {/* Sort & Results Count */}
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <p className="text-xs sm:text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">{sortedRestaurants.length}</span> restaurants found
              </p>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="text-xs text-muted-foreground hidden sm:inline">Sort by:</span>
                <select
                  className="text-xs sm:text-sm bg-transparent border border-border rounded-lg px-1.5 sm:px-2 py-1.5"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Active Filters */}
            {(selectedCuisines.length > 0 || selectedPriceRange.length > 0 || minRating > 0 || isVegOnly || isOpenOnly) && (
              <div className="flex flex-wrap gap-2 mb-4">
                {selectedCuisines.map((c) => (
                  <Badge key={c} variant="secondary" className="gap-1 px-3 py-1.5">
                    {c}
                    <button onClick={() => toggleCuisine(c)}>
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
                {selectedPriceRange.map((r) => (
                  <Badge key={r} variant="secondary" className="gap-1 px-3 py-1.5">
                    {'$'.repeat(r)}
                    <button onClick={() => togglePriceRange(r)}>
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
                {minRating > 0 && (
                  <Badge variant="secondary" className="gap-1 px-3 py-1.5">
                    {minRating}+ stars
                    <button onClick={() => setMinRating(0)}>
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                )}
                {isVegOnly && (
                  <Badge variant="secondary" className="gap-1 px-3 py-1.5">
                    Veg Only
                    <button onClick={() => setIsVegOnly(false)}>
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                )}
              </div>
            )}

            {/* Restaurant List */}
            {sortedRestaurants.length === 0 ? (
              <div className="text-center py-12 sm:py-20">
                <Search className="w-12 h-12 sm:w-16 sm:h-16 text-muted-foreground/50 mx-auto mb-3 sm:mb-4" />
                <h3 className="text-lg sm:text-xl font-semibold mb-2">No restaurants found</h3>
                <p className="text-muted-foreground text-sm mb-4">Try adjusting your filters or search query</p>
                <Button variant="outline" size="sm" className="sm:h-auto" onClick={clearFilters}>Clear Filters</Button>
              </div>
            ) : (
              <StaggerContainer staggerDelay={0.03} className="space-y-3 sm:space-y-4">
                {sortedRestaurants.map((restaurant) => (
                  <StaggerItem key={restaurant.id}>
                    <Link href={`/restaurant/${restaurant.id}`}>
                      <motion.div
                        className="flex gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-border bg-card group active:scale-[0.98]"
                        {...microInteractions.lift}
                      >
                        <img
                          src={restaurant.banner_image}
                          alt={restaurant.name}
                          className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 rounded-xl object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-bold text-secondary dark:text-white group-hover:text-primary transition-colors">
                                {restaurant.name}
                              </h3>
                              <p className="text-sm text-muted-foreground line-clamp-1">
                                {restaurant.cuisine_types.join(' • ')}
                              </p>
                            </div>
                            <div className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-green-500/10 text-green-600 text-sm font-semibold">
                              <Star className="w-3.5 h-3.5 fill-current" />
                              {restaurant.rating}
                            </div>
                          </div>
                          <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
                              {restaurant.delivery_time} min
                            </span>
                            <span className="flex items-center gap-1">
                              <Bike className="w-3.5 h-3.5" />
                              {formatPrice(restaurant.delivery_fee)}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5" />
                              {formatDistance(restaurant.distance || 0)}
                            </span>
                            <span>{'$'.repeat(restaurant.price_range)}</span>
                          </div>
                          <div className="flex items-center gap-2 mt-2">
                            {restaurant.is_veg && (
                              <Badge variant="outline" className="text-[10px] px-2 border-green-500 text-green-600">
                                Pure Veg
                              </Badge>
                            )}
                            {restaurant.is_open ? (
                              <Badge variant="outline" className="text-[10px] px-2 border-green-500 text-green-600">
                                Open
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="text-[10px] px-2 border-red-500 text-red-600">
                                Closed
                              </Badge>
                            )}
                            <span className="text-xs text-muted-foreground">
                              Min. {formatPrice(restaurant.minimum_order)}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    </Link>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Filter Content Component
function FilterContent({
  selectedCuisines,
  toggleCuisine,
  selectedPriceRange,
  togglePriceRange,
  minRating,
  setMinRating,
  isVegOnly,
  setIsVegOnly,
  isOpenOnly,
  setIsOpenOnly,
  clearFilters,
}: {
  selectedCuisines: string[];
  toggleCuisine: (c: string) => void;
  selectedPriceRange: number[];
  togglePriceRange: (r: number) => void;
  minRating: number;
  setMinRating: (r: number) => void;
  isVegOnly: boolean;
  setIsVegOnly: (v: boolean) => void;
  isOpenOnly: boolean;
  setIsOpenOnly: (v: boolean) => void;
  clearFilters: () => void;
}) {
  return (
    <div className="space-y-6">
      {/* Cuisine */}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
          Cuisine
        </h4>
        <div className="flex flex-wrap gap-2">
          {getCuisineTypes().slice(0, 10).map((cuisine) => (
            <button
              key={cuisine}
              onClick={() => toggleCuisine(cuisine)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                selectedCuisines.includes(cuisine)
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {cuisine}
            </button>
          ))}
        </div>
      </div>

      <Separator />

      {/* Price Range */}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
          Price Range
        </h4>
        <div className="flex gap-2">
          {[1, 2, 3, 4].map((range) => (
            <button
              key={range}
              onClick={() => togglePriceRange(range)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedPriceRange.includes(range)
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {'$'.repeat(range)}
            </button>
          ))}
        </div>
      </div>

      <Separator />

      {/* Rating */}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
          Minimum Rating
        </h4>
        <div className="flex gap-2">
          {[3, 3.5, 4, 4.5].map((rating) => (
            <button
              key={rating}
              onClick={() => setMinRating(rating)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1 ${
                minRating === rating
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              <Star className="w-3 h-3 fill-current" />
              {rating}+
            </button>
          ))}
        </div>
      </div>

      <Separator />

      {/* Other Filters */}
      <div className="space-y-3">
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-sm">Veg Only</span>
          <input
            type="checkbox"
            className="accent-primary"
            checked={isVegOnly}
            onChange={() => setIsVegOnly(!isVegOnly)}
          />
        </label>
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-sm">Open Now</span>
          <input
            type="checkbox"
            className="accent-primary"
            checked={isOpenOnly}
            onChange={() => setIsOpenOnly(!isOpenOnly)}
          />
        </label>
      </div>
    </div>
  );
}
