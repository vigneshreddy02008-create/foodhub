import { NextRequest, NextResponse } from 'next/server';
import { mockOrders } from '@/data/mockData';
import { generateOrderId } from '@/lib/utils';
import { withAuth } from '@/lib/api-auth';
import type { Order } from '@/types';

// GET /api/orders?userId=xxx&status=xxx
export const GET = withAuth(async (request: NextRequest) => {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');
  const status = searchParams.get('status');

  let orders = [...mockOrders];

  if (userId) {
    orders = orders.filter((o) => o.user_id === userId);
  }

  if (status) {
    orders = orders.filter((o) => o.status === status);
  }

  orders.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  return NextResponse.json({ success: true, data: orders });
});

// POST /api/orders - Create a new order (requires auth)
export const POST = withAuth(async (request: NextRequest) => {
  try {
    const body = await request.json();

    if (!body.user_id || !body.restaurant_id || !body.items || !body.payment_method) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const newOrder: Partial<Order> = {
      id: generateOrderId(),
      user_id: body.user_id,
      restaurant_id: body.restaurant_id,
      delivery_address_id: body.delivery_address_id,
      status: 'pending',
      items: body.items,
      subtotal: body.subtotal,
      delivery_fee: body.delivery_fee || 0,
      tip_amount: body.tip_amount || 0,
      discount_amount: body.discount_amount || 0,
      tax_amount: body.tax_amount || 0,
      total_amount: body.total_amount,
      coupon_code: body.coupon_code,
      payment_method: body.payment_method,
      payment_status: 'pending',
      estimated_delivery_time: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
      special_instructions: body.special_instructions,
      created_at: new Date().toISOString(),
    };

    return NextResponse.json({ success: true, data: newOrder }, { status: 201 });
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid request' }, { status: 400 });
  }
});
