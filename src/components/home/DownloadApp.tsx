'use client';

import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { AnimatedDiv } from '@/components/ui/AnimatedSection';
import { Apple, Smartphone, QrCode, Check, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const benefits = [
  'Real-time order tracking',
  'Exclusive app-only offers',
  'One-tap reordering',
  'Push notifications',
  'Save favorite restaurants',
];

export function DownloadApp() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-primary opacity-95" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <AnimatedDiv
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
              Get the FoodHub App
            </h2>
            <p className="text-white/80 text-lg mb-8">
              Download our app for the fastest food delivery experience with exclusive app-only deals.
            </p>

            <div className="space-y-3 mb-8">
              {benefits.map((benefit, index) => (
                <AnimatedDiv
                  key={benefit}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.08 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="text-white/90 text-sm">{benefit}</span>
                </AnimatedDiv>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-white/90 rounded-xl px-6 h-12 gap-3"
              >
                <Apple className="w-5 h-5" />
                <div className="text-left">
                  <div className="text-[10px] text-muted-foreground">Download on</div>
                  <div className="text-sm font-semibold">App Store</div>
                </div>
              </Button>
              <Button
                size="lg"
                className="bg-white/10 text-white hover:bg-white/20 border border-white/20 rounded-xl px-6 h-12 gap-3"
              >
                <Smartphone className="w-5 h-5" />
                <div className="text-left">
                  <div className="text-[10px] text-white/60">Get it on</div>
                  <div className="text-sm font-semibold">Google Play</div>
                </div>
              </Button>
            </div>
          </AnimatedDiv>

          {/* Right - Phone Mockup */}
          <AnimatedDiv
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative">
              {/* Phone Frame */}
              <div className="w-[280px] h-[560px] rounded-[3rem] border-[3px] border-white/20 bg-white/10 backdrop-blur-sm p-4 shadow-2xl">
                <div className="w-full h-full rounded-[2.5rem] bg-white overflow-hidden">
                  <div className="h-full flex flex-col">
                    {/* Phone Header */}
                    <div className="bg-gradient-primary px-6 pt-8 pb-6">
                      <p className="text-white/70 text-xs mb-1">Delivering to</p>
                      <p className="text-white font-semibold text-sm">123 Main St, Apt 4B</p>
                    </div>
                    {/* Phone Content */}
                    <div className="flex-1 p-4 space-y-3">
                      <p className="text-xs font-semibold text-gray-500">YOUR ORDER</p>
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-lg">
                            {['🍝', '🥗', '🍰'][i - 1]}
                          </div>
                          <div className="flex-1">
                            <p className="text-xs font-medium text-gray-800">
                              {['Spaghetti Carbonara', 'Garden Salad', 'Tiramisu'][i - 1]}
                            </p>
                            <p className="text-[10px] text-gray-400">x1</p>
                          </div>
                          <p className="text-xs font-semibold text-gray-800">
                            ${['15.99', '10.99', '8.99'][i - 1]}
                          </p>
                        </div>
                      ))}
                      <div className="border-t pt-3 mt-3">
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-500">Total</span>
                          <span className="font-bold text-primary">$35.97</span>
                        </div>
                      </div>
                    </div>
                    {/* Phone Bottom */}
                    <div className="px-4 pb-4">
                      <div className="w-full h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
                        <span className="text-white text-xs font-semibold">Track Order</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* QR Code Badge */}
              <AnimatedDiv
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-4 -right-8 glass rounded-2xl p-4 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <QrCode className="w-8 h-8 text-white" />
                  <div>
                    <div className="text-xs text-white font-medium">Scan to</div>
                    <div className="text-xs text-white/70">Download</div>
                  </div>
                </div>
              </AnimatedDiv>
            </div>
          </AnimatedDiv>
        </div>
      </div>
    </section>
  );
}
