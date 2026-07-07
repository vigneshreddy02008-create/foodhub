'use client';

import { HeroSection } from '@/components/home/HeroSection';
import { CategorySection } from '@/components/home/CategorySection';
import { PopularRestaurants } from '@/components/home/PopularRestaurants';
import { OffersSection } from '@/components/home/OffersSection';
import { ReviewsSection } from '@/components/home/ReviewsSection';
import { DownloadApp } from '@/components/home/DownloadApp';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <CategorySection />
      <PopularRestaurants />
      <OffersSection />
      <ReviewsSection />
      <DownloadApp />
    </div>
  );
}
