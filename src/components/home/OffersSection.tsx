'use client';

import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { AnimatedDiv } from '@/components/ui/AnimatedSection';
import { Percent, Gift, Zap, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const offers = [
  {
    id: 1,
    title: '50% OFF',
    subtitle: 'On your first order',
    description: 'Use code WELCOME50',
    icon: Gift,
    gradient: 'from-primary to-red-600',
    bgImage: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80',
  },
  {
    id: 2,
    title: 'Free Delivery',
    subtitle: 'On orders above $20',
    description: 'No code needed',
    icon: Zap,
    gradient: 'from-accent to-orange-600',
    bgImage: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80',
  },
  {
    id: 3,
    title: '20% Cashback',
    subtitle: 'Pay with FoodHub Wallet',
    description: 'Use wallet balance',
    icon: Percent,
    gradient: 'from-green-500 to-emerald-600',
    bgImage: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80',
  },
];

export function OffersSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedDiv
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h2 className="text-3xl font-bold text-secondary dark:text-white">
              Exclusive Offers
            </h2>
            <p className="text-muted-foreground mt-2">
              Deals that make your meal even better
            </p>
          </div>
          <Button variant="ghost" className="gap-2 text-primary">
            View All <ArrowRight className="w-4 h-4" />
          </Button>
        </AnimatedDiv>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offers.map((offer, index) => (
            <AnimatedDiv
              key={offer.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group cursor-pointer rounded-2xl overflow-hidden h-48"
            >
              {/* Background Image */}
              <img
                src={offer.bgImage}
                alt={offer.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className={`absolute inset-0 bg-gradient-to-r ${offer.gradient} opacity-85`} />

              <div className="relative h-full p-6 flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm">
                    Limited Time
                  </Badge>
                  <offer.icon className="w-8 h-8 text-white/60" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">{offer.title}</h3>
                  <p className="text-white/90 text-sm">{offer.subtitle}</p>
                  <p className="text-white/70 text-xs mt-1">{offer.description}</p>
                </div>
              </div>
            </AnimatedDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
