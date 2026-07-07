export const APP_NAME = 'FoodHub';
export const APP_DESCRIPTION = 'Delicious food delivered to your doorstep';

export const CUISINE_TYPES = [
  'Italian',
  'Chinese',
  'Mexican',
  'Indian',
  'Japanese',
  'Thai',
  'American',
  'Mediterranean',
  'French',
  'Korean',
  'Vietnamese',
  'Middle Eastern',
] as const;

export const SORT_OPTIONS = [
  { value: 'rating', label: 'Highest Rated' },
  { value: 'delivery_time', label: 'Fastest Delivery' },
  { value: 'distance', label: 'Nearest First' },
  { value: 'price_low', label: 'Price: Low to High' },
  { value: 'price_high', label: 'Price: High to Low' },
] as const;

export const ORDER_STATUS_FLOW: Record<string, { label: string; description: string; icon: string }> = {
  pending: { label: 'Order Placed', description: 'Your order has been placed', icon: '📋' },
  confirmed: { label: 'Order Confirmed', description: 'Restaurant has confirmed your order', icon: '✅' },
  preparing: { label: 'Preparing', description: 'Your food is being prepared', icon: '👨‍🍳' },
  ready_for_pickup: { label: 'Ready for Pickup', description: 'Your order is ready', icon: '📦' },
  out_for_delivery: { label: 'Out for Delivery', description: 'Delivery partner is on the way', icon: '🛵' },
  delivered: { label: 'Delivered', description: 'Your food has been delivered', icon: '🎉' },
};

export const DELIVERY_FEE = 2.99;
export const TAX_RATE = 0.08;
export const FREE_DELIVERY_MINIMUM = 20;
export const MINIMUM_ORDER = 5;
export const TIP_AMOUNTS = [1, 2, 3, 5];

export const COLORS = {
  primary: '#E23744',
  primaryDark: '#C62828',
  secondary: '#1A1A2E',
  accent: '#FF6B35',
  success: '#2ECC71',
  warning: '#F1C40F',
  error: '#E74C3C',
  background: '#FAFAFA',
  surface: '#FFFFFF',
  text: '#1A1A2E',
  textSecondary: '#666666',
  border: '#E8E8E8',
  veg: '#2ECC71',
  nonVeg: '#E74C3C',
};

export const MOCK_IMAGES = {
  restaurant:
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
  food: [
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80',
    'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80',
    'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80',
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80',
    'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=800&q=80',
  ],
  avatar:
    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
  hero: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&q=80',
  logo: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=200&q=80',
  banner: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80',
  delivery: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=800&q=80',
};
