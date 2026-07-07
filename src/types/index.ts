// ============ User Types ============
export interface User {
  id: string;
  email: string;
  phone?: string;
  full_name: string;
  avatar_url?: string;
  role: 'user' | 'restaurant_owner' | 'delivery_partner' | 'admin';
  created_at: string;
  updated_at: string;
}

export interface Address {
  id: string;
  user_id: string;
  label: string;
  full_address: string;
  apartment?: string;
  landmark?: string;
  latitude: number;
  longitude: number;
  is_default: boolean;
  created_at: string;
}

// ============ Restaurant Types ============
export interface Restaurant {
  id: string;
  owner_id: string;
  name: string;
  slug: string;
  description: string;
  banner_image: string;
  logo: string;
  cuisine_types: string[];
  rating: number;
  total_ratings: number;
  price_range: 1 | 2 | 3 | 4;
  delivery_fee: number;
  minimum_order: number;
  delivery_time: string;
  distance?: number;
  is_open: boolean;
  opening_time: string;
  closing_time: string;
  is_veg: boolean;
  address: string;
  latitude: number;
  longitude: number;
  phone: string;
  email: string;
  is_approved: boolean;
  created_at: string;
  updated_at: string;
}

export interface MenuCategory {
  id: string;
  restaurant_id: string;
  name: string;
  description?: string;
  display_order: number;
  is_active: boolean;
  created_at: string;
}

export interface FoodItem {
  id: string;
  restaurant_id: string;
  category_id: string;
  name: string;
  description: string;
  images: string[];
  price: number;
  discounted_price?: number;
  calories?: number;
  is_veg: boolean;
  is_popular: boolean;
  is_recommended: boolean;
  preparation_time: number;
  ingredients: string[];
  addons: Addon[];
  customizations: Customization[];
  is_available: boolean;
  created_at: string;
  updated_at: string;
}

export interface Addon {
  id: string;
  name: string;
  price: number;
  is_available: boolean;
}

export interface Customization {
  id: string;
  name: string;
  type: 'single' | 'multiple';
  options: CustomizationOption[];
  required: boolean;
}

export interface CustomizationOption {
  id: string;
  name: string;
  price: number;
  is_default: boolean;
}

// ============ Order Types ============
export interface CartItem {
  id: string;
  food_item: FoodItem;
  quantity: number;
  selected_addons: Addon[];
  selected_customizations: Record<string, string[]>;
  special_instructions?: string;
  total_price: number;
}

export interface Order {
  id: string;
  user_id: string;
  restaurant_id: string;
  delivery_address_id?: string;
  delivery_partner_id?: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  delivery_fee: number;
  tip_amount: number;
  discount_amount: number;
  tax_amount: number;
  total_amount: number;
  coupon_code?: string;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  estimated_delivery_time: string;
  delivered_at?: string;
  special_instructions?: string;
  created_at: string;
  updated_at: string;
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'ready_for_pickup'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export type PaymentMethod = 'cash_on_delivery' | 'card' | 'upi' | 'wallet';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';

export interface OrderItem {
  id: string;
  order_id: string;
  food_item_id: string;
  food_item_name: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  addons: Addon[];
  customizations: string[];
  special_instructions?: string;
}

// ============ Review Types ============
export interface Review {
  id: string;
  user_id: string;
  user_name: string;
  user_avatar?: string;
  restaurant_id?: string;
  food_item_id?: string;
  rating: number;
  comment: string;
  images: string[];
  created_at: string;
}

// ============ Coupon Types ============
export interface Coupon {
  id: string;
  code: string;
  description: string;
  discount_type: 'percentage' | 'fixed';
  discount_value: number;
  minimum_order: number;
  max_discount: number;
  usage_limit: number;
  used_count: number;
  is_active: boolean;
  expires_at: string;
  created_at: string;
}

// ============ Wallet Types ============
export interface Wallet {
  id: string;
  user_id: string;
  balance: number;
  created_at: string;
  updated_at: string;
}

export interface Transaction {
  id: string;
  wallet_id: string;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  reference_type?: string;
  reference_id?: string;
  created_at: string;
}

// ============ Notification Types ============
export interface Notification {
  id: string;
  user_id: string;
  type: 'order' | 'promo' | 'payment' | 'system';
  title: string;
  message: string;
  is_read: boolean;
  data?: Record<string, string>;
  created_at: string;
}

// ============ Delivery Partner Types ============
export interface DeliveryPartner {
  id: string;
  user_id: string;
  vehicle_type: 'bike' | 'scooter' | 'car';
  vehicle_number: string;
  is_available: boolean;
  current_latitude?: number;
  current_longitude?: number;
  total_deliveries: number;
  rating: number;
  earnings: number;
  is_verified: boolean;
  created_at: string;
}

// ============ AI Types ============
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  created_at: string;
}

export interface FoodRecommendation {
  food_item: FoodItem;
  restaurant: Restaurant;
  reason: string;
  match_score: number;
}

// ============ Table Booking Types ============
export interface TableBooking {
  id: string;
  restaurant_id: string;
  user_id: string;
  date: string;
  time: string;
  guests: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  special_requests?: string;
  created_at: string;
}

// ============ Dashboard Stats Types ============
export interface DashboardStats {
  total_orders: number;
  total_revenue: number;
  total_users: number;
  total_restaurants: number;
  orders_today: number;
  revenue_today: number;
  pending_orders: number;
  average_rating: number;
}

// ============ API Response Types ============
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  total: number;
  page: number;
  limit: number;
  total_pages: number;
}

// ============ Filter Types ============
export interface SearchFilters {
  query: string;
  cuisine?: string[];
  price_range?: number[];
  rating?: number;
  is_veg?: boolean;
  is_open?: boolean;
  sort_by?: 'rating' | 'delivery_time' | 'distance' | 'price_low' | 'price_high';
  location?: {
    latitude: number;
    longitude: number;
  };
}
