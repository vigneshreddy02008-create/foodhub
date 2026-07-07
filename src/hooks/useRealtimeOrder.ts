'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { isSupabaseConfigured } from '@/lib/supabase/client';
import { mockOrders, getRestaurantById } from '@/data/mockData';
import type { Order, Restaurant } from '@/types';
import { ORDER_STATUS_FLOW } from '@/lib/constants';
import { getTimeRemaining } from '@/lib/utils';

interface RealtimeOrderState {
  order: Order | null;
  restaurant: Restaurant | null;
  statusIndex: number;
  isLive: boolean;
  eta: { minutes: number; seconds: number };
}

export function useRealtimeOrder(orderId?: string) {
  const [state, setState] = useState<RealtimeOrderState>({
    order: null,
    restaurant: null,
    statusIndex: 0,
    isLive: false,
    eta: { minutes: 10, seconds: 0 },
  });

  useEffect(() => {
    if (!orderId) return;

    if (!isSupabaseConfigured) {
      // Use mock data fallback
      const mockOrder = mockOrders.find((o) => o.id === orderId);
      if (!mockOrder) return;

      const mockRestaurant = getRestaurantById(mockOrder.restaurant_id);
      const statusKeys = Object.keys(ORDER_STATUS_FLOW);
      const currentIdx = statusKeys.indexOf(mockOrder.status);

      setState({
        order: mockOrder,
        restaurant: mockRestaurant || null,
        statusIndex: currentIdx,
        isLive: mockOrder.status !== 'delivered',
        eta: { minutes: 10, seconds: 0 },
      });

      // Simulate status progression (for demo)
      if (mockOrder.status !== 'delivered') {
        const statusTimer = setInterval(() => {
          setState((prev) => {
            if (prev.statusIndex < statusKeys.length - 1) {
              const newIndex = prev.statusIndex + 1;
              return {
                ...prev,
                statusIndex: newIndex,
                isLive: statusKeys[newIndex] !== 'delivered',
              };
            }
            return prev;
          });
        }, 15000);

        // Simulate ETA countdown
        const etaTimer = setInterval(() => {
          setState((prev) => ({
            ...prev,
            eta: prev.eta.seconds === 0
              ? prev.eta.minutes === 0
                ? prev.eta
                : { minutes: prev.eta.minutes - 1, seconds: 59 }
              : { ...prev.eta, seconds: prev.eta.seconds - 1 },
          }));
        }, 1000);

        return () => {
          clearInterval(statusTimer);
          clearInterval(etaTimer);
        };
      }

      return;
    }

    // Real Supabase Realtime subscription
    const supabase = createClient();

    // Initial fetch
    const fetchOrder = async () => {
      const { data: order } = await supabase
        .from('orders')
        .select('*, order_items(*), restaurants(*)')
        .eq('id', orderId)
        .single();

      if (order) {
        const statusKeys = Object.keys(ORDER_STATUS_FLOW);
        const currentIdx = statusKeys.indexOf(order.status);

        setState({
          order: order as Order,
          restaurant: (order as any).restaurants as Restaurant,
          statusIndex: currentIdx,
          isLive: order.status !== 'delivered',
          eta: getTimeRemaining(order.estimated_delivery_time),
        });
      }
    };

    fetchOrder();

    // Subscribe to real-time changes on the order
    const channel = supabase
      .channel(`order-${orderId}`)
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'orders',
          filter: `id=eq.${orderId}`,
        },
        (payload) => {
          const updatedOrder = payload.new as Order;
          const statusKeys = Object.keys(ORDER_STATUS_FLOW);
          const currentIdx = statusKeys.indexOf(updatedOrder.status);

          setState((prev) => ({
            ...prev,
            order: updatedOrder,
            statusIndex: currentIdx,
            isLive: updatedOrder.status !== 'delivered',
            eta: getTimeRemaining(updatedOrder.estimated_delivery_time),
          }));
        }
      )
      .subscribe();

    // ETA countdown timer
    const etaTimer = setInterval(() => {
      setState((prev) => ({
        ...prev,
        eta: prev.eta.seconds === 0
          ? prev.eta.minutes === 0
            ? prev.eta
            : { minutes: prev.eta.minutes - 1, seconds: 59 }
          : { ...prev.eta, seconds: prev.eta.seconds - 1 },
      }));
    }, 1000);

    return () => {
      supabase.removeChannel(channel);
      clearInterval(etaTimer);
    };
  }, [orderId, isSupabaseConfigured]);

  return state;
}


