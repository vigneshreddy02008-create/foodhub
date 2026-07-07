import { NextRequest, NextResponse } from 'next/server';
import {
  getRestaurantById,
  getCategoriesByRestaurant,
  getFoodItemsByCategory,
  getReviewsByRestaurant,
  mockFoodItems,
} from '@/data/mockData';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const restaurant = getRestaurantById(id);

  if (!restaurant) {
    return NextResponse.json({ success: false, error: 'Restaurant not found' }, { status: 404 });
  }

  const categories = getCategoriesByRestaurant(id);
  const foodItems = mockFoodItems[id] || [];
  const reviews = getReviewsByRestaurant(id);

  return NextResponse.json({
    success: true,
    data: {
      restaurant,
      categories,
      menu: foodItems,
      reviews,
    },
  });
}
