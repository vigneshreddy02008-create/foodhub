import { NextRequest, NextResponse } from 'next/server';
import { mockRestaurants } from '@/data/mockData';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q')?.toLowerCase();
  const cuisine = searchParams.get('cuisine');
  const sort = searchParams.get('sort');
  const veg = searchParams.get('veg');

  let restaurants = [...mockRestaurants];

  if (query) {
    restaurants = restaurants.filter(
      (r) =>
        r.name.toLowerCase().includes(query) ||
        r.cuisine_types.some((c) => c.toLowerCase().includes(query)) ||
        r.description.toLowerCase().includes(query)
    );
  }

  if (cuisine) {
    restaurants = restaurants.filter((r) =>
      r.cuisine_types.some((c) => c.toLowerCase() === cuisine.toLowerCase())
    );
  }

  if (veg === 'true') {
    restaurants = restaurants.filter((r) => r.is_veg);
  }

  if (sort) {
    switch (sort) {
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
  }

  return NextResponse.json({
    success: true,
    data: restaurants,
    total: restaurants.length,
  });
}
