'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  MapPin,
  CreditCard,
  Wallet,
  Banknote,
  Smartphone,
  ChevronRight,
  Check,
  Truck,
  Clock,
  Shield,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/lib/utils';
import { mockAddresses } from '@/data/mockData';
import { TAX_RATE } from '@/lib/constants';

const paymentMethods = [
  { id: 'card', label: 'Credit/Debit Card', icon: CreditCard, description: 'Visa, Mastercard, Rupay' },
  { id: 'upi', label: 'UPI', icon: Smartphone, description: 'Google Pay, PhonePe, Paytm' },
  { id: 'wallet', label: 'FoodHub Wallet', icon: Wallet, description: 'Balance: $24.50' },
  { id: 'cash_on_delivery', label: 'Cash on Delivery', icon: Banknote, description: 'Pay when you receive' },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, restaurant, tipAmount, specialInstructions, getSubtotal, getDeliveryFee, getDiscount, getTotal, getTax, clearCart } = useCartStore();
  const [selectedAddress, setSelectedAddress] = useState(mockAddresses[0]?.id || '');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showNewAddress, setShowNewAddress] = useState(false);

  const subtotal = getSubtotal();
  const deliveryFee = getDeliveryFee();
  const discount = getDiscount();
  const tax = getTax();
  const total = getTotal();

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    // Simulate order processing
    await new Promise((resolve) => setTimeout(resolve, 2000));
    clearCart();
    // Navigate to order tracking (mock order ID)
    router.push('/order-tracking/mock-order-123');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
          <p className="text-muted-foreground mb-4">Add items before checking out</p>
          <Button onClick={() => router.push('/')}>Browse Restaurants</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pb-24 md:pb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-secondary dark:text-white mb-6 sm:mb-8">Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            {/* Delivery Address */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card rounded-2xl p-4 sm:p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-primary" />
                <h2 className="font-semibold text-lg">Delivery Address</h2>
              </div>

              <div className="space-y-3">
                {mockAddresses.map((addr) => (
                  <label
                    key={addr.id}
                    className={`flex items-start gap-3 p-3 sm:p-4 rounded-xl border cursor-pointer transition-all ${
                      selectedAddress === addr.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="address"
                      value={addr.id}
                      checked={selectedAddress === addr.id}
                      onChange={() => setSelectedAddress(addr.id)}
                      className="mt-1 accent-primary w-4 h-4"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm">{addr.label}</span>
                        {addr.is_default && (
                          <Badge variant="secondary" className="text-[10px] px-2">Default</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{addr.full_address}</p>
                      {addr.landmark && (
                        <p className="text-xs text-muted-foreground mt-0.5">📍 {addr.landmark}</p>
                      )}
                    </div>
                    {selectedAddress === addr.id && (
                      <Check className="w-5 h-5 text-primary flex-shrink-0" />
                    )}
                  </label>
                ))}

                <Button
                  variant="outline"
                  className="w-full rounded-xl border-dashed"
                  onClick={() => setShowNewAddress(!showNewAddress)}
                >
                  + Add New Address
                </Button>

                {showNewAddress && (
                  <div className="p-4 rounded-xl border border-border space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label>Label</Label>
                        <Input placeholder="Home, Work, etc." className="rounded-xl h-10" />
                      </div>
                      <div>
                        <Label>Apartment/Suite</Label>
                        <Input placeholder="Optional" className="rounded-xl h-10" />
                      </div>
                    </div>
                    <div>
                      <Label>Full Address</Label>
                      <Textarea placeholder="Enter your full address" className="rounded-xl" rows={2} />
                    </div>
                    <div>
                      <Label>Landmark (optional)</Label>
                      <Input placeholder="Nearby landmark" className="rounded-xl h-10" />
                    </div>
                    <Button className="rounded-xl bg-gradient-primary">Save Address</Button>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Payment Method */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card rounded-2xl p-4 sm:p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <CreditCard className="w-5 h-5 text-primary" />
                <h2 className="font-semibold text-lg">Payment Method</h2>
              </div>

              <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-2 sm:space-y-3">
                {paymentMethods.map((method) => (
                  <label
                    key={method.id}
                    className={`flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === method.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <RadioGroupItem value={method.id} className="accent-primary w-4 h-4" />
                    <method.icon className={`w-5 h-5 sm:w-6 sm:h-6 ${
                      paymentMethod === method.id ? 'text-primary' : 'text-muted-foreground'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm truncate">{method.label}</p>
                      <p className="text-xs text-muted-foreground truncate">{method.description}</p>
                    </div>
                  </label>
                ))}
              </RadioGroup>

              {paymentMethod === 'card' && (
                <div className="mt-4 p-4 rounded-xl border border-border space-y-3">
                  <div>
                    <Label>Card Number</Label>
                    <Input placeholder="4242 4242 4242 4242" className="rounded-xl h-10" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label>Expiry Date</Label>
                      <Input placeholder="MM/YY" className="rounded-xl h-10" />
                    </div>
                    <div>
                      <Label>CVV</Label>
                      <Input placeholder="123" type="password" className="rounded-xl h-10" />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'upi' && (
                <div className="mt-4 p-4 rounded-xl border border-border">
                  <Label>UPI ID</Label>
                  <Input placeholder="username@upi" className="rounded-xl h-10 mt-1" />
                </div>
              )}
            </motion.div>

            {/* Special Instructions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card rounded-2xl p-4 sm:p-6"
            >
              <h2 className="font-semibold text-lg mb-2 sm:mb-4">Special Instructions</h2>
              <Textarea
                placeholder="Any instructions for the restaurant or delivery partner?"
                className="rounded-xl"
                rows={2}
                value={specialInstructions}
                onChange={(e) => useCartStore.getState().setSpecialInstructions(e.target.value)}
              />
            </motion.div>

            {/* Delivery Time */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card rounded-2xl p-4 sm:p-6"
            >
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary" />
                <div>
                  <h2 className="font-semibold text-sm sm:text-base">Estimated Delivery</h2>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {restaurant?.delivery_time || '25-35'} minutes • Free delivery above $20
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Security Badge */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="w-4 h-4" />
              <span>Your payment information is secure and encrypted</span>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 glass-card rounded-2xl p-4 sm:p-6">
              <h2 className="font-semibold text-lg mb-4">Order Summary</h2>

              {/* Restaurant Info */}
              {restaurant && (
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-border">
                  <img
                    src={restaurant.logo}
                    alt={restaurant.name}
                    className="w-12 h-12 rounded-xl object-cover"
                  />
                  <div>
                    <p className="font-semibold text-sm">{restaurant.name}</p>
                    <p className="text-xs text-muted-foreground">{restaurant.cuisine_types.join(' • ')}</p>
                  </div>
                </div>
              )}

              {/* Items */}
              <div className="space-y-3 mb-4 pb-4 border-b border-border">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      <span className="text-foreground font-medium">{item.quantity}x</span> {item.food_item.name}
                    </span>
                    <span className="font-medium">
                      {formatPrice(item.total_price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Delivery Fee</span>
                  <span>{formatPrice(deliveryFee)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax (8%)</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                {tipAmount > 0 && (
                  <div className="flex justify-between text-muted-foreground">
                    <span>Tip</span>
                    <span>{formatPrice(tipAmount)}</span>
                  </div>
                )}
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}
              </div>

              <Separator className="my-3" />

              <div className="flex justify-between font-bold text-lg mb-6">
                <span>Total</span>
                <span className="text-primary">{formatPrice(total)}</span>
              </div>

              <Button
                className="w-full h-12 rounded-xl bg-gradient-primary hover:opacity-90 text-white font-semibold text-base"
                onClick={handlePlaceOrder}
                disabled={isProcessing || !selectedAddress}
              >
                {isProcessing ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing...
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-2">
                    <Truck className="w-5 h-5" />
                    Place Order • {formatPrice(total)}
                  </div>
                )}
              </Button>

              <p className="text-xs text-muted-foreground text-center mt-3">
                By placing this order, you agree to our Terms of Service
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
