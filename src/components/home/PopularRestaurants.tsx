'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { useInView } from 'framer-motion';
import { AnimatedDiv } from '@/components/ui/AnimatedSection';
import { Star, Clock, MapPin, ArrowRight, Bike } from 'lucide-react';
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
                <div className="group rounded-2xl overflow-hidden border border-border bg-card hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={restaurant.banner_image}
                      alt={restaurant.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 flex gap-2">
                      {restaurant.is_veg && (
                        <Badge className="bg-green-500/90 text-white border-0 text-xs">Pure Veg</Badge>
                      )}
                      {restaurant.delivery_time && parseInt(restaurant.delivery_time) < 30 && (
                        <Badge className="bg-primary/90 text-white border-0 text-xs">Fast Delivery</Badge>
                      )}
                    </div>

                    {/* Offer Badge */}
                    <div className="absolute bottom-3 left-3">
                      <Badge className="bg-accent/90 text-white border-0 text-xs">
                        {Math.floor(Math.random() * 30) + 10}% OFF
                      </Badge>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-bold text-secondary dark:text-white group-hover:text-primary transition-colors">
                        {restaurant.name}
                      </h3>
                      <div className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-green-500/10 text-green-600 text-sm font-semibold">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        {restaurant.rating}
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground mb-3 line-clamp-1">
                      {restaurant.cuisine_types.join(' • ')}
                    </p>

                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{restaurant.delivery_time} min</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{formatDistance(restaurant.distance || 0)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Bike className="w-3.5 h-3.5" />
                        <span>{formatPrice(restaurant.delivery_fee)}</span>
                      </div>
                    </div>
                  </div>
                </div>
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
                <div className="group rounded-2xl overflow-hidden border border-border bg-card hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={restaurant.banner_image}
                      alt={restaurant.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute top-3 left-3">
                      <div className="flex items-center gap-1 text-white text-sm font-medium bg-black/40 backdrop-blur-sm rounded-lg px-2.5 py-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {formatDistance(restaurant.distance || 0)}
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-bold text-secondary dark:text-white group-hover:text-primary transition-colors">
                        {restaurant.name}
                      </h3>
                      <div className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-green-500/10 text-green-600 text-sm font-semibold">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        {restaurant.rating}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-1">
                      {restaurant.cuisine_types.join(' • ')}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{restaurant.delivery_time} min</span>
                      </div>
                      <span>•</span>
                      <span>{formatPrice(restaurant.delivery_fee)} delivery</span>
                    </div>
                  </div>
                </div>
              </Link>
            </AnimatedDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
