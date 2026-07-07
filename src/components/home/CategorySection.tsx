'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { useInView } from 'framer-motion';
import { AnimatedDiv } from '@/components/ui/AnimatedSection';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getCuisineTypes } from '@/data/mockData';

const categoryIcons: Record<string, string> = {
  Italian: '🍝',
  Chinese: '🥟',
  Mexican: '🌮',
  Indian: '🍛',
  Japanese: '🍣',
  Thai: '🍜',
  American: '🍔',
  Mediterranean: '🥙',
  French: '🥐',
  Korean: '🥘',
  Vietnamese: '🍜',
  'Middle Eastern': '🧆',
  Pizza: '🍕',
  Sushi: '🍣',
  Asian: '🥢',
  'Dim Sum': '🥟',
  Vegetarian: '🥗',
  Vegan: '🌱',
  Healthy: '🥦',
  'Latin American': '🌯',
  Curry: '🍛',
  Burgers: '🍔',
  'Fast Food': '🍟',
  Bakery: '🥖',
  Desserts: '🍰',
};

const categoryColors: Record<string, string> = {
  Italian: 'from-red-500 to-orange-500',
  Chinese: 'from-red-600 to-red-400',
  Mexican: 'from-green-500 to-red-500',
  Indian: 'from-orange-500 to-red-500',
  Japanese: 'from-red-400 to-pink-500',
  American: 'from-blue-500 to-red-500',
  Pizza: 'from-yellow-500 to-red-500',
  Sushi: 'from-red-400 to-pink-400',
  Vegetarian: 'from-green-400 to-emerald-500',
  Bakery: 'from-amber-400 to-orange-500',
  Desserts: 'from-pink-400 to-purple-500',
};

export function CategorySection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const scrollRef = useRef<HTMLDivElement>(null);
  const cuisines = getCuisineTypes();

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section ref={ref} className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <AnimatedDiv
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between mb-10"
        >
          <div>
            <h2 className="text-3xl font-bold text-secondary dark:text-white">
              What are you craving?
            </h2>
            <p className="text-muted-foreground mt-2">
              Explore cuisines from around the world
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              onClick={() => scroll('left')}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              onClick={() => scroll('right')}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </AnimatedDiv>

        {/* Categories Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-none pb-4 -mx-4 px-4 snap-x snap-mandatory"
        >
          {cuisines.map((cuisine, index) => {
            const icon = categoryIcons[cuisine] || '🍽️';
            const color = categoryColors[cuisine] || 'from-gray-500 to-gray-400';
            return (
              <AnimatedDiv
                key={cuisine}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="snap-start"
              >
                <Link
                  href={`/search?cuisine=${cuisine.toLowerCase()}`}
                  className="flex flex-col items-center gap-3 group"
                >
                  <div
                    className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br ${color} p-0.5 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105`}
                  >
                    <div className="w-full h-full rounded-2xl bg-white dark:bg-[#14141F] flex items-center justify-center">
                      <span className="text-3xl sm:text-4xl">{icon}</span>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors whitespace-nowrap">
                    {cuisine}
                  </span>
                </Link>
              </AnimatedDiv>
            );
          })}
        </div>
      </div>
    </section>
  );
}
