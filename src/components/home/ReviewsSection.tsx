'use client';

import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { AnimatedDiv } from '@/components/ui/AnimatedSection';
import { Star, Quote } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const reviews = [
  {
    id: 1,
    name: 'Emily Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    rating: 5,
    text: 'FoodHub is amazing! The food arrived hot and fresh. The tracking feature is incredibly useful - I knew exactly when to expect my order.',
    restaurant: 'Italian Kitchen',
  },
  {
    id: 2,
    name: 'James Chen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    rating: 5,
    text: "I've tried many food delivery apps but FoodHub is by far the best. The UI is beautiful, delivery is always on time, and the restaurant selection is fantastic.",
    restaurant: 'Sakura Sushi',
  },
  {
    id: 3,
    name: 'Sarah Johnson',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    rating: 4,
    text: 'Great app with excellent restaurant choices. The vegan filter is a lifesaver for me. Wish there were more plant-based options but overall fantastic experience!',
    restaurant: 'Green Garden',
  },
  {
    id: 4,
    name: 'Michael Park',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
    rating: 5,
    text: 'The loyalty rewards program is fantastic! I earn points on every order and get free delivery regularly. Highly recommend FoodHub to everyone.',
    restaurant: 'Spice Route',
  },
];

export function ReviewsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-16 bg-muted/50 dark:bg-[#0A0A0F]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedDiv
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-secondary dark:text-white mb-3">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Thousands of happy customers trust FoodHub for their daily meals
          </p>
        </AnimatedDiv>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, index) => (
            <AnimatedDiv
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative p-6 rounded-2xl border border-border bg-card hover:shadow-lg transition-all duration-300"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-primary/10" />
              <div className="flex items-center gap-3 mb-4">
                <Avatar className="w-12 h-12 ring-2 ring-primary/20">
                  <AvatarImage src={review.avatar} />
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {review.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-semibold text-sm text-secondary dark:text-white">
                    {review.name}
                  </h4>
                  <p className="text-xs text-muted-foreground">via {review.restaurant}</p>
                </div>
              </div>
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < review.rating
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-gray-200 dark:text-gray-600'
                    }`}
                  />
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{review.text}</p>
            </AnimatedDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
