'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart,
  X,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  Tag,
} from 'lucide-react';
import { useState } from 'react';
import { useIsClient } from '@/hooks/useIsClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/lib/utils';
import { DELIVERY_FEE, TAX_RATE, TIP_AMOUNTS } from '@/lib/constants';
import type { Coupon } from '@/types';

export function CartSheet() {
  const isClient = useIsClient();
  const {
    items,
    isOpen,
    closeCart,
    restaurant,
    coupon,
    removeItem,
    updateQuantity,
    tipAmount,
    setTipAmount,
    setCoupon,
    clearCart,
  } = useCartStore();

  const [couponCode, setCouponCode] = useState('');
  const [couponLoading, setCouponLoading] = useState(false);
  const [couponError, setCouponError] = useState('');

  const subtotal = items.reduce((sum, item) => sum + item.total_price * item.quantity, 0);
  const deliveryFee = restaurant?.delivery_fee ?? DELIVERY_FEE;
  const tax = subtotal * TAX_RATE;
  const discount = coupon ?
    (coupon.discount_type === 'percentage'
      ? subtotal * (coupon.discount_value / 100)
      : coupon.discount_value
    ) : 0;
  const appliedDiscount = Math.min(discount, coupon?.max_discount ?? discount);
  const total = subtotal + deliveryFee + tax + tipAmount - appliedDiscount;

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    setCouponLoading(true);
    setCouponError('');

    try {
      const res = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: couponCode.trim(), subtotal }),
      });
      const result = await res.json();

      if (result.success) {
        const applied: Coupon = {
          id: result.data.id,
          code: result.data.code,
          description: result.data.description,
          discount_type: result.data.discount_type,
          discount_value: result.data.discount_value,
          minimum_order: result.data.minimum_order,
          max_discount: result.data.max_discount,
          usage_limit: result.data.usage_limit,
          used_count: result.data.used_count,
          is_active: result.data.is_active,
          expires_at: result.data.expires_at,
          created_at: result.data.created_at,
        };
        setCoupon(applied);
        setCouponCode('');
      } else {
        setCouponError(result.error || 'Invalid coupon code');
      }
    } catch {
      setCouponError('Failed to validate coupon. Please try again.');
    } finally {
      setCouponLoading(false);
    }
  };

  const handleRemoveCoupon = () => {
    setCoupon(null);
    setCouponError('');
  };

  if (!isClient) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50"
            onClick={closeCart}
          />

          {/* Cart Sheet */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-background border-l border-border z-50 shadow-2xl flex flex-col md:rounded-none rounded-t-3xl"
            style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
          >
            {/* Drag handle for mobile */}
            <div className="md:hidden flex justify-center pt-2 pb-0">
              <div className="w-10 h-1 rounded-full bg-muted-foreground/30" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-primary" />
                <h2 className="font-bold text-lg">
                  Your Cart ({items.length})
                </h2>
              </div>
              <Button variant="ghost" size="icon" className="rounded-full" onClick={closeCart}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-4">
                  <ShoppingCart className="w-10 h-10 text-muted-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Your cart is empty</h3>
                <p className="text-muted-foreground text-sm mb-6">
                  Add items from a restaurant to get started
                </p>
                <Button onClick={closeCart} className="rounded-full bg-gradient-primary">
                  Browse Restaurants
                </Button>
              </div>
            ) : (
              <>
                {/* Restaurant Info */}
                {restaurant && (
                  <div className="px-4 py-3 bg-muted/50 flex items-center gap-3">
                    <img
                      src={restaurant.logo}
                      alt={restaurant.name}
                      className="w-10 h-10 rounded-lg object-cover"
                    />
                    <div>
                      <p className="font-semibold text-sm">{restaurant.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatPrice(restaurant.delivery_fee)} delivery • {restaurant.delivery_time} min
                      </p>
                    </div>
                  </div>
                )}

                {/* Cart Items */}
                <ScrollArea className="flex-1 px-4 py-4">
                  <div className="space-y-4">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="flex gap-3 p-3 rounded-xl border border-border bg-card"
                      >
                        <img
                          src={item.food_item.images[0]}
                          alt={item.food_item.name}
                          className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="font-semibold text-sm text-secondary dark:text-white truncate">
                                {item.food_item.name}
                              </h4>
                              {item.selected_addons.length > 0 && (
                                <p className="text-[10px] text-muted-foreground mt-0.5">
                                  +{item.selected_addons.map((a) => a.name).join(', ')}
                                </p>
                              )}
                            </div>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-muted-foreground hover:text-destructive transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center gap-1 border border-border rounded-xl overflow-hidden">
                              <button
                                className="p-2 sm:p-1.5 hover:bg-muted transition-colors"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              >
                                <Minus className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                              </button>
                              <span className="text-sm font-medium min-w-[32px] text-center">
                                {item.quantity}
                              </span>
                              <button
                                className="p-2 sm:p-1.5 hover:bg-muted transition-colors"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              >
                                <Plus className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                              </button>
                            </div>
                            <span className="font-semibold text-sm">
                              {formatPrice(item.total_price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>

                {/* Coupon */}
                <div className="px-4 py-3 border-t border-border">
                  {coupon ? (
                    <div className="flex items-center justify-between p-2 rounded-lg bg-green-500/10 border border-green-200">
                      <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-green-600" />
                        <div>
                          <p className="text-sm font-semibold text-green-700 dark:text-green-400">
                            {coupon.code}
                          </p>
                          <p className="text-xs text-green-600/70">
                            {coupon.description} • -{formatPrice(appliedDiscount)}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={handleRemoveCoupon}
                        className="text-green-600 hover:text-green-800 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-primary flex-shrink-0" />
                        <Input
                          placeholder="Enter coupon code"
                          className="h-9 text-sm rounded-lg"
                          value={couponCode}
                          onChange={(e) => { setCouponCode(e.target.value.toUpperCase()); setCouponError(''); }}
                          onKeyDown={(e) => e.key === 'Enter' && handleApplyCoupon()}
                        />
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-9 rounded-lg"
                          onClick={handleApplyCoupon}
                          disabled={couponLoading || !couponCode.trim()}
                        >
                          {couponLoading ? (
                            <div className="w-3.5 h-3.5 border-2 border-muted-foreground/30 border-t-muted-foreground rounded-full animate-spin" />
                          ) : (
                            'Apply'
                          )}
                        </Button>
                      </div>
                      {couponError && (
                        <p className="text-xs text-destructive ml-6">{couponError}</p>
                      )}
                    </div>
                  )}
                </div>

                {/* Tip */}
                <div className="px-4 py-3 border-t border-border">
                  <p className="text-xs font-medium text-muted-foreground mb-2">Tip your delivery partner</p>
                  <div className="flex gap-2">
                    {TIP_AMOUNTS.map((amount) => (
                      <button
                        key={amount}
                        onClick={() => setTipAmount(tipAmount === amount ? 0 : amount)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                          tipAmount === amount
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-muted-foreground hover:bg-muted/80'
                        }`}
                      >
                        ${amount}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Summary */}
                <div className="px-4 py-3 border-t border-border space-y-2">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Delivery Fee</span>
                    <span>{formatPrice(deliveryFee)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Tax</span>
                    <span>{formatPrice(tax)}</span>
                  </div>
                  {tipAmount > 0 && (
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Tip</span>
                      <span>{formatPrice(tipAmount)}</span>
                    </div>
                  )}
                  {appliedDiscount > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Discount ({coupon?.code})</span>
                      <span>-{formatPrice(appliedDiscount)}</span>
                    </div>
                  )}
                  <Separator />
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>

                {/* Checkout Button */}
                <div className="p-4 border-t border-border">
                  <Link href="/checkout" onClick={closeCart}>
                    <Button className="w-full h-12 rounded-xl bg-gradient-primary hover:opacity-90 text-white font-semibold text-base gap-2">
                      Proceed to Checkout
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
