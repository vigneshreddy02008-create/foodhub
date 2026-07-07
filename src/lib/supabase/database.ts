import { isSupabaseConfigured } from './client';
import { createServerSupabaseClient } from './server';
import {
  mockRestaurants,
  mockFoodItems,
  mockMenuCategories,
  mockReviews,
  mockOrders,
} from '@/data/mockData';
import type {
  Restaurant,
  FoodItem,
  MenuCategory,
  Review,
  Order,
} from '@/types';

// ============ RESTAURANTS ============

export async function getRestaurants(options?: {
  query?: string;
  cuisine?: string;
  sort?: string;
  veg?: boolean;
}): Promise<Restaurant[]> {
  if (!isSupabaseConfigured()) {
    // Use mock data
    let restaurants = [...mockRestaurants];

    if (options?.query) {
      const q = options.query.toLowerCase();
      restaurants = restaurants.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.cuisine_types.some((c) => c.toLowerCase().includes(q))
      );
    }

    if (options?.sort === 'rating') {
      restaurants.sort((a, b) => b.rating - a.rating);
    }

    return restaurants;
  }

  // Real Supabase query
  const supabase = await createServerSupabaseClient();
  let query = supabase.from('restaurants').select('*');

  if (options?.query) {
    query = query.ilike('name', `%${options.query}%`);
  }

  if (options?.cuisine) {
    query = query.contains('cuisine_types', [options.cuisine]);
  }

  if (options?.veg) {
    query = query.eq('is_veg', true);
  }

  if (options?.sort === 'rating') {
    query = query.order('rating', { ascending: false });
  }

  const { data } = await query;
  return (data as Restaurant[]) || [];
}

export async function getRestaurantById(
  id: string
): Promise<Restaurant | null> {
  if (!isSupabaseConfigured()) {
    return mockRestaurants.find((r) => r.id === id) || null;
  }

  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from('restaurants')
    .select('*')
    .eq('id', id)
    .single();

  return data as Restaurant | null;
}

// ============ MENU ============

export async function getMenuCategories(
  restaurantId: string
): Promise<MenuCategory[]> {
  if (!isSupabaseConfigured()) {
    return mockMenuCategories[restaurantId] || [];
  }

  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from('menu_categories')
    .select('*')
    .eq('restaurant_id', restaurantId)
    .order('display_order');

  return (data as MenuCategory[]) || [];
}

export async function getFoodItems(
  restaurantId: string,
  categoryId?: string
): Promise<FoodItem[]> {
  if (!isSupabaseConfigured()) {
    const items = mockFoodItems[restaurantId] || [];
    return categoryId
      ? items.filter((i) => i.category_id === categoryId)
      : items;
  }

  const supabase = await createServerSupabaseClient();
  let query = supabase
    .from('food_items')
    .select('*, food_item_addons(*), food_item_customizations(*)')
    .eq('restaurant_id', restaurantId)
    .eq('is_available', true);

  if (categoryId) {
    query = query.eq('category_id', categoryId);
  }

  const { data } = await query;
  return (data as FoodItem[]) || [];
}

// ============ ORDERS ============

export async function getOrders(userId: string): Promise<Order[]> {
  if (!isSupabaseConfigured()) {
    return mockOrders.filter((o) => o.user_id === userId);
  }

  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from('orders')
    .select('*, order_items(*)')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  return (data as Order[]) || [];
}

export async function createOrder(
  order: Omit<Order, 'id' | 'created_at' | 'updated_at'>
): Promise<Order | null> {
  if (!isSupabaseConfigured()) {
    return {
      ...order,
      id: `mock-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    } as Order;
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from('orders')
    .insert({
      user_id: order.user_id,
      restaurant_id: order.restaurant_id,
      delivery_address_id: order.delivery_address_id,
      status: order.status || 'pending',
      items: JSON.stringify(order.items),
      subtotal: order.subtotal,
      delivery_fee: order.delivery_fee,
      tip_amount: order.tip_amount,
      discount_amount: order.discount_amount,
      tax_amount: order.tax_amount,
      total_amount: order.total_amount,
      coupon_code: order.coupon_code,
      payment_method: order.payment_method,
      payment_status: order.payment_status || 'pending',
      estimated_delivery_time: order.estimated_delivery_time,
      special_instructions: order.special_instructions,
    } as any)
    .select()
    .single();

  if (error) throw error;
  return data as Order | null;
}

// ============ REVIEWS ============

export async function getReviews(restaurantId: string): Promise<Review[]> {
  if (!isSupabaseConfigured()) {
    return mockReviews.filter((r) => r.restaurant_id === restaurantId);
  }

  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from('reviews')
    .select('*, users(full_name, avatar_url)')
    .eq('restaurant_id', restaurantId)
    .order('created_at', { ascending: false });

  return (data as Review[]) || [];
}

// ============ COUPONS ============

export async function validateCoupon(
  code: string,
  subtotal: number
): Promise<{
  valid: boolean;
  discount?: number;
  message?: string;
}> {
  if (!isSupabaseConfigured()) {
    // Use mock coupon validation
    const { mockCoupons } = await import('@/data/mockData');
    const coupon = mockCoupons.find(
      (c) => c.code.toUpperCase() === code.toUpperCase() && c.is_active
    );

    if (!coupon) return { valid: false, message: 'Invalid coupon code' };
    if (subtotal < coupon.minimum_order)
      return { valid: false, message: `Minimum order of $${coupon.minimum_order} required` };

    const discount =
      coupon.discount_type === 'percentage'
        ? subtotal * (coupon.discount_value / 100)
        : coupon.discount_value;

    return {
      valid: true,
      discount: Math.min(discount, coupon.max_discount || discount),
    };
  }

  const supabase = await createServerSupabaseClient();
  const { data: coupon } = await supabase
    .from('coupons')
    .select('*')
    .eq('code', code.toUpperCase())
    .eq('is_active', true)
    .single();

  if (!coupon) return { valid: false, message: 'Invalid coupon code' };
  if (subtotal < coupon.minimum_order)
    return { valid: false, message: `Minimum order of $${coupon.minimum_order} required` };

  const discount =
    coupon.discount_type === 'percentage'
      ? subtotal * (coupon.discount_value / 100)
      : coupon.discount_value;

  return {
    valid: true,
    discount: Math.min(discount, coupon.max_discount || discount),
  };
}
