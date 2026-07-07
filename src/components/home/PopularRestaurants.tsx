'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { AnimatedDiv } from '@/components/ui/AnimatedSection';
import { Star, Clock, MapPin, ArrowRight, Bike, Heart, Percent } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockRestaurants, getPopularRestaurants } from '@/data/mockData';
import { formatPrice, formatDistance, formatTime } from '@/lib/utils';

export function PopularRestaurants() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  const popularRestaurants = getPopularRestaurants();
  const nearbyRestaurants = [...mockRestaurants]
    .sort((a, b) => (a.distance || 999) - (b.distance || 999))
    .slice(0, 4);

  return (
    <section ref={ref} className="py-16 bg-muted/50 dark:bg-[#0A0A0F]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Popular Restaurants */}
        <AnimatedDiv
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-secondary dark:text-white">
                Popular Restaurants
              </h2>
              <p className="text-muted-foreground mt-2">
                Top-rated restaurants in your area
              </p>
            </div>
            <Link href="/search?sort=rating">
              <Button variant="ghost" className="gap-2 text-primary">
                View All <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </AnimatedDiv>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {popularRestaurants.map((restaurant, index) => (
            <AnimatedDiv
              key={restaurant.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={`/restaurant/${restaurant.id}`}>
                <motion.div
                  className="group rounded-2xl overflow-hidden border border-border bg-card card-shine"
                  whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <div className="absolute inset-0 bg-muted img-placeholder" />
                    <motion.img
                      src={restaurant.banner_image}
                      alt={restaurant.name}
                      className="relative w-full h-full object-cover"
                      loading="lazy"
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.6 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 flex gap-2">
                      {restaurant.is_veg && (
                        <Badge className="bg-green-500/90 text-white border-0 text-xs backdrop-blur-sm">Pure Veg</Badge>
                      )}
                      {restaurant.delivery_time && parseInt(restaurant.delivery_time) < 30 && (
                        <Badge className="bg-primary/90 text-white border-0 text-xs backdrop-blur-sm">Fast Delivery</Badge>
                      )}
                    </div>

                    {/* Favorite button */}
                    <motion.button
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => e.preventDefault()}
                    >
                      <Heart className="w-4 h-4 text-white" />
                    </motion.button>

                    {/* Offer Badge */}
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
                      <motion.div
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.2 + index * 0.1 }}
                      >
                        <Badge className="bg-gradient-to-r from-accent to-orange-500 text-white border-0 text-xs shadow-lg flex items-center gap-1">
                          <Percent className="w-3 h-3" />
                          {Math.floor(Math.random() * 30) + 10}% OFF
                        </Badge>
                      </motion.div>
                    </div>

                    {/* Time badge on image */}
                    <div className="absolute bottom-3 right-3">
                      <div className="price-chip text-white text-[11px] px-2 py-1 rounded-lg flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {restaurant.delivery_time} min
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-bold text-secondary dark:text-white group-hover:text-primary transition-colors">
                        {restaurant.name}
                      </h3>
                      <div className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-green-500/10 text-green-600 text-sm font-semibold rating-glow">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        {restaurant.rating}
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground mb-3 line-clamp-1">
                      {restaurant.cuisine_types.join(' • ')}
                    </p>

                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1 bg-muted/50 px-2 py-1 rounded-lg">
                        <MapPin className="w-3 h-3" />
                        <span>{formatDistance(restaurant.distance || 0)}</span>
                      </div>
                      <div className="flex items-center gap-1 bg-muted/50 px-2 py-1 rounded-lg">
                        <Bike className="w-3 h-3" />
                        <span>{formatPrice(restaurant.delivery_fee)}</span>
                      </div>
                      <div className="text-xs text-muted-foreground/50">
                        {'$'.repeat(restaurant.price_range)}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Link>
            </AnimatedDiv>
          ))}
        </div>

        {/* Nearby Restaurants */}
        <AnimatedDiv
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-secondary dark:text-white">
                Near You
              </h2>
              <p className="text-muted-foreground mt-2">
                Restaurants close to your location
              </p>
            </div>
            <Link href="/search?sort=distance">
              <Button variant="ghost" className="gap-2 text-primary">
                View All <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </AnimatedDiv>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {nearbyRestaurants.map((restaurant, index) => (
            <AnimatedDiv
              key={restaurant.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
            >
              <Link href={`/restaurant/${restaurant.id}`}>
                <motion.div
                  className="group rounded-2xl overflow-hidden border border-border bg-card card-shine"
                  whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <div className="absolute inset-0 bg-muted img-placeholder" />
                    <motion.img
                      src={restaurant.banner_image}
                      alt={restaurant.name}
                      className="relative w-full h-full object-cover"
                      loading="lazy"
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.6 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                    <div className="absolute top-3 left-3">
                      <div className="flex items-center gap-1 text-white text-sm font-medium bg-black/40 backdrop-blur-sm rounded-lg px-2.5 py-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {formatDistance(restaurant.distance || 0)}
                      </div>
                    </div>
                    <div className="absolute bottom-3 right-3">
                      <div className="price-chip text-white text-[11px] px-2 py-1 rounded-lg flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {restaurant.delivery_time} min
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-bold text-secondary dark:text-white group-hover:text-primary transition-colors">
                        {restaurant.name}
                      </h3>
                      <div className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-green-500/10 text-green-600 text-sm font-semibold rating-glow">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        {restaurant.rating}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-1">
                      {restaurant.cuisine_types.join(' • ')}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1 bg-muted/50 px-2 py-1 rounded-lg">
                        <Bike className="w-3 h-3" />
                        <span>{formatPrice(restaurant.delivery_fee)}</span>
                      </div>
                      <span className="text-muted-foreground/30">•</span>
                      <span>{'$'.repeat(restaurant.price_range)}</span>
                    </div>
                  </div>
                </motion.div>
              </Link>
            </AnimatedDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
