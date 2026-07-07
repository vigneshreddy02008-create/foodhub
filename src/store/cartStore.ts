import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, FoodItem, Addon, Coupon, Restaurant } from '@/types';

interface CartState {
  items: CartItem[];
  restaurant: Restaurant | null;
  coupon: Coupon | null;
  tipAmount: number;
  specialInstructions: string;
  isOpen: boolean;

  // Actions
  addItem: (
    foodItem: FoodItem,
    quantity?: number,
    addons?: Addon[],
    customizations?: Record<string, string[]>,
    instructions?: string
  ) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  setRestaurant: (restaurant: Restaurant) => void;
  setCoupon: (coupon: Coupon | null) => void;
  setTipAmount: (amount: number) => void;
  setSpecialInstructions: (instructions: string) => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;

  // Computed
  getSubtotal: () => number;
  getDeliveryFee: () => number;
  getDiscount: () => number;
  getTax: () => number;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      restaurant: null,
      coupon: null,
      tipAmount: 0,
      specialInstructions: '',
      isOpen: false,

      addItem: (foodItem, quantity = 1, addons = [], customizations = {}, instructions) => {
        set((state) => {
          const addonTotal = addons.reduce((sum, a) => sum + a.price, 0);
          const customizationTotal = Object.values(customizations).reduce((sum, options) => {
            return sum + options.reduce((s, optId) => {
              const found = foodItem.customizations
                .flatMap((c) => c.options)
                .find((o) => o.id === optId);
              return s + (found?.price || 0);
            }, 0);
          }, 0);

          const totalPrice = (foodItem.discounted_price || foodItem.price) + addonTotal + customizationTotal;

          const existingItem = state.items.find(
            (item) =>
              item.food_item.id === foodItem.id &&
              JSON.stringify(item.selected_addons) === JSON.stringify(addons) &&
              JSON.stringify(item.selected_customizations) === JSON.stringify(customizations)
          );

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.id === existingItem.id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
            };
          }

          const newItem: CartItem = {
            id: `${foodItem.id}-${Date.now()}`,
            food_item: foodItem,
            quantity,
            selected_addons: addons,
            selected_customizations: customizations,
            special_instructions: instructions,
            total_price: totalPrice,
          };

          return { items: [...state.items, newItem] };
        });
      },

      removeItem: (itemId) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== itemId),
        }));
      },

      updateQuantity: (itemId, quantity) => {
        set((state) => ({
          items: quantity <= 0
            ? state.items.filter((item) => item.id !== itemId)
            : state.items.map((item) =>
                item.id === itemId ? { ...item, quantity } : item
              ),
        }));
      },

      clearCart: () => {
        set({ items: [], restaurant: null, coupon: null, tipAmount: 0, specialInstructions: '' });
      },

      setRestaurant: (restaurant) => {
        const state = get();
        if (state.restaurant?.id !== restaurant.id) {
          set({ items: [], restaurant, coupon: null });
        }
      },

      setCoupon: (coupon) => set({ coupon }),
      setTipAmount: (amount) => set({ tipAmount: amount }),
      setSpecialInstructions: (instructions) => set({ specialInstructions: instructions }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      getSubtotal: () => {
        return get().items.reduce((sum, item) => sum + item.total_price * item.quantity, 0);
      },

      getDeliveryFee: () => {
        return get().restaurant?.delivery_fee ?? 0;
      },

      getDiscount: () => {
        const coupon = get().coupon;
        if (!coupon) return 0;
        const subtotal = get().getSubtotal();
        if (subtotal < coupon.minimum_order) return 0;
        const discount =
          coupon.discount_type === 'percentage'
            ? subtotal * (coupon.discount_value / 100)
            : coupon.discount_value;
        return Math.min(discount, coupon.max_discount);
      },

      getTax: () => {
        return get().getSubtotal() * 0.08;
      },

      getTotal: () => {
        const subtotal = get().getSubtotal();
        return subtotal + get().getDeliveryFee() + get().getTax() + get().tipAmount - get().getDiscount();
      },

      getItemCount: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },
    }),
    {
      name: 'foodhub-cart',
      partialize: (state) => ({
        items: state.items,
        restaurant: state.restaurant,
        coupon: state.coupon,
        tipAmount: state.tipAmount,
        specialInstructions: state.specialInstructions,
      }),
    }
  )
);
