'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Circle,
  Clock,
  Bike,
  MapPin,
  Phone,
  MessageCircle,
  Star,
  AlertCircle,
  ThumbsUp,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { formatPrice } from '@/lib/utils';
import { mockOrders, getRestaurantById } from '@/data/mockData';
import { ORDER_STATUS_FLOW } from '@/lib/constants';
import { LiveMap } from '@/components/map/LiveMap';
import type { OrderStatus } from '@/types';

export default function OrderTrackingPage() {
  const params = useParams();
  const router = useRouter();
  const order = mockOrders.find((o) => o.id === params.id);
  const restaurant = order ? getRestaurantById(order.restaurant_id) : null;

  // Rate & Review state
  const [showReview, setShowReview] = useState(false);
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [hoveredRating, setHoveredRating] = useState(0);

  const [currentStatusIndex, setCurrentStatusIndex] = useState(
    order ? Object.keys(ORDER_STATUS_FLOW).indexOf(order.status) : 0
  );
  const [eta, setEta] = useState({ minutes: 10, seconds: 0 });

  const statuses = Object.entries(ORDER_STATUS_FLOW);

  // Simulate order progress
  useEffect(() => {
    if (!order || order.status === 'delivered') return;

    const interval = setInterval(() => {
      setEta((prev) => {
        if (prev.seconds === 0) {
          if (prev.minutes === 0) return prev;
          return { minutes: prev.minutes - 1, seconds: 59 };
        }
        return { ...prev, seconds: prev.seconds - 1 };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [order]);

  // Simulate status progression
  useEffect(() => {
    if (!order || order.status === 'delivered') return;

    const statusKeys = Object.keys(ORDER_STATUS_FLOW);
    const currentIdx = statusKeys.indexOf(order.status);

    // Advance status every 15 seconds for demo purposes
    if (currentIdx < statusKeys.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStatusIndex(currentIdx + 1);
      }, 15000);
      return () => clearTimeout(timer);
    }
  }, [order, currentStatusIndex]);

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Order not found</h1>
          <p className="text-muted-foreground mb-4">This order doesn't exist.</p>
          <Button onClick={() => router.push('/')}>Go Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-3xl mx-auto px-3 sm:px-6 lg:px-8 pb-24 md:pb-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6 sm:mb-8"
        >
          <Badge className="mb-3 sm:mb-4 px-3 sm:px-4 py-1 text-xs sm:text-sm bg-green-500/10 text-green-600 border-green-200">
            {order.status === 'delivered' ? 'Delivered' : 'Live'}
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-bold text-secondary dark:text-white mb-2">
            {order.status === 'delivered' ? 'Order Delivered!' : 'Order in Progress'}
          </h1>
          <p className="text-muted-foreground">
            Order #{order.id} • {restaurant?.name}
          </p>
        </motion.div>

        {/* ETA Countdown */}
        {order.status !== 'delivered' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card rounded-2xl p-6 sm:p-8 text-center mb-6 sm:mb-8"
          >
            <p className="text-xs sm:text-sm text-muted-foreground mb-1 sm:mb-2">Estimated delivery in</p>
            <div className="text-4xl sm:text-5xl font-extrabold text-primary mb-1 sm:mb-2 font-mono">
              {eta.minutes}:{eta.seconds.toString().padStart(2, '0')}
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground">Arriving soon!</p>
          </motion.div>
        )}

        {/* Order Status Timeline */}          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8"
          >
          <div className="space-y-0">
            {statuses.map(([key, status], index) => {
              const isCompleted = index <= currentStatusIndex;
              const isCurrent = index === currentStatusIndex;
              const isDelivered = key === 'delivered';

              return (
                <div key={key} className="flex gap-4">
                  {/* Timeline Line */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                        isCompleted
                          ? isDelivered
                            ? 'bg-green-500 text-white'
                            : 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground'
                      } ${isCurrent ? 'ring-4 ring-primary/20' : ''}`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-5 h-5" />
                      ) : (
                        <Circle className="w-5 h-5" />
                      )}
                    </div>
                    {index < statuses.length - 1 && (
                      <div
                        className={`w-0.5 h-12 ${
                          isCompleted ? 'bg-primary' : 'bg-border'
                        }`}
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className={`pb-8 ${index === statuses.length - 1 ? 'pb-0' : ''}`}>
                    <h3
                      className={`font-semibold ${
                        isCompleted ? 'text-foreground' : 'text-muted-foreground'
                      }`}
                    >
                      {status.label}
                    </h3>
                    <p
                      className={`text-sm ${
                        isCompleted ? 'text-muted-foreground' : 'text-muted-foreground/60'
                      }`}
                    >
                      {status.description}
                    </p>
                    {isCurrent && !isDelivered && (
                      <div className="flex items-center gap-1 mt-1">
                        <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                        <span className="text-xs text-primary font-medium">In progress</span>
                      </div>
                    )}
                    {isDelivered && isCompleted && (
                      <div className="mt-2 flex gap-1 text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Delivery Partner Info */}
        {order.delivery_partner_id && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8"
          >
            <h2 className="font-semibold text-lg mb-4">Delivery Partner</h2>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-gradient-primary flex items-center justify-center text-white text-xl font-bold">
                  M
                </div>
                <div>
                  <p className="font-semibold">Mike Smith</p>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                    <span>4.9 • 1,250 deliveries</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" className="rounded-full">
                  <Phone className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full">
                  <MessageCircle className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Live Map with Leaflet */}
            <div className="mt-4">
              <LiveMap
                restaurantLat={40.7262}
                restaurantLng={-74.0026}
                deliveryLat={40.7128}
                deliveryLng={-74.006}
                restaurantName={restaurant?.name || 'Restaurant'}
                driverName="Mike Smith"
                isDelivered={order.status === 'delivered'}
              />
            </div>
          </motion.div>
        )}

        {/* Order Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card rounded-2xl p-4 sm:p-6"
        >
          <h2 className="font-semibold text-lg mb-4">Order Details</h2>
          <div className="space-y-3">
            {order.items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  <span className="text-foreground font-medium">{item.quantity}x</span>{' '}
                  {item.food_item_name}
                </span>
                <span className="font-medium">{formatPrice(item.total_price)}</span>
              </div>
            ))}
          </div>

          <Separator className="my-4" />

          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>{formatPrice(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Delivery Fee</span>
              <span>{formatPrice(order.delivery_fee)}</span>
            </div>
            {order.tip_amount > 0 && (
              <div className="flex justify-between text-muted-foreground">
                <span>Tip</span>
                <span>{formatPrice(order.tip_amount)}</span>
              </div>
            )}
            {order.discount_amount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Discount</span>
                <span>-{formatPrice(order.discount_amount)}</span>
              </div>
            )}
          </div>

          <Separator className="my-3" />

          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span className="text-primary">{formatPrice(order.total_amount)}</span>
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
            <span>Payment: {order.payment_method.replace('_', ' ').replace(/\b\w/g, (l) => l.toUpperCase())}</span>
            <span>•</span>
            <span>{order.payment_status === 'paid' ? 'Paid' : 'Pending'}</span>
          </div>
        </motion.div>

        {/* Cancel Order */}
        {order.status !== 'delivered' && order.status !== 'cancelled' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-center mt-8"
          >
            <Dialog>
              <DialogTrigger
                render={
                  <Button variant="outline" className="rounded-xl gap-2 text-destructive border-destructive/30 hover:bg-destructive/10">
                    <AlertCircle className="w-4 h-4" />
                    Cancel Order
                  </Button>
                }
              />
              <DialogContent className="sm:max-w-sm">
                <DialogHeader>
                  <DialogTitle>Cancel Order?</DialogTitle>
                </DialogHeader>
                <p className="text-sm text-muted-foreground">
                  Are you sure you want to cancel this order? This action cannot be undone.
                </p>
                <div className="flex gap-3 mt-4">
                  <DialogClose
                    render={
                      <Button variant="outline" className="flex-1 rounded-xl">
                        Keep Order
                      </Button>
                    }
                  />
                  <Button
                    className="flex-1 rounded-xl bg-destructive hover:bg-destructive/90 text-white"
                    onClick={() => {
                      // In mock mode, redirect to home
                      router.push('/');
                    }}
                  >
                    Yes, Cancel
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </motion.div>
        )}

        {/* Rate & Review — shown after delivery */}
        {order.status === 'delivered' && !reviewSubmitted && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card rounded-2xl p-6 mb-8 text-center"
          >
            {!showReview ? (
              <>
                <ThumbsUp className="w-12 h-12 text-primary mx-auto mb-3" />
                <h2 className="text-xl font-bold text-secondary dark:text-white mb-2">
                  How was your meal?
                </h2>
                <p className="text-sm text-muted-foreground mb-4">
                  Your feedback helps {restaurant?.name} improve
                </p>
                <Button
                  className="rounded-xl bg-gradient-primary gap-2"
                  onClick={() => setShowReview(true)}
                >
                  <Star className="w-4 h-4" />
                  Rate & Review
                </Button>
              </>
            ) : (
              <div className="space-y-4">
                <h3 className="font-semibold">Rate your experience</h3>

                {/* Star Rating */}
                <div className="flex justify-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      onMouseEnter={() => setHoveredRating(star)}
                      onMouseLeave={() => setHoveredRating(0)}
                      className="transition-transform hover:scale-110"
                    >
                      <Star
                        className={`w-8 h-8 ${
                          star <= (hoveredRating || reviewRating)
                            ? 'text-yellow-400 fill-yellow-400'
                            : 'text-gray-300 dark:text-gray-600'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                {/* Comment */}
                <textarea
                  className="w-full rounded-xl border border-border bg-background p-3 text-sm resize-none"
                  rows={3}
                  placeholder="Tell us about your experience..."
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                />

                {/* Submit */}
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1 rounded-xl"
                    onClick={() => { setShowReview(false); setReviewRating(0); setReviewComment(''); }}
                  >
                    Cancel
                  </Button>
                  <Button
                    className="flex-1 rounded-xl bg-gradient-primary"
                    disabled={reviewRating === 0}
                    onClick={() => {
                      setReviewSubmitted(true);
                      setShowReview(false);
                    }}
                  >
                    Submit Review
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* Review Submitted Confirmation */}
        {reviewSubmitted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card rounded-2xl p-6 mb-8 text-center"
          >
            <div className="w-14 h-14 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-3">
              <ThumbsUp className="w-7 h-7 text-green-500" />
            </div>
            <h3 className="font-semibold text-lg mb-1">Thank you for your feedback!</h3>
            <p className="text-sm text-muted-foreground">
              You rated {restaurant?.name} {reviewRating}/5
            </p>
            {reviewComment && (
              <p className="text-sm text-muted-foreground mt-2 italic">"{reviewComment}"</p>
            )}
          </motion.div>
        )}

        {/* Help Button */}
        <div className="text-center mt-4">
          <Button variant="outline" className="rounded-xl gap-2">
            <MessageCircle className="w-4 h-4" />
            Need Help?
          </Button>
        </div>
      </div>
    </div>
  );
}
