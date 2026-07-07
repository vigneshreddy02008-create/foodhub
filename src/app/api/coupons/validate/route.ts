import { NextRequest, NextResponse } from 'next/server';
import { mockCoupons } from '@/data/mockData';

export async function POST(request: NextRequest) {
  try {
    const { code, subtotal } = await request.json();

    if (!code) {
      return NextResponse.json(
        { success: false, error: 'Coupon code is required' },
        { status: 400 }
      );
    }

    const coupon = mockCoupons.find(
      (c) => c.code.toUpperCase() === code.toUpperCase() && c.is_active
    );

    if (!coupon) {
      return NextResponse.json(
        { success: false, error: 'Invalid or expired coupon code' },
        { status: 404 }
      );
    }

    if (new Date(coupon.expires_at) < new Date()) {
      return NextResponse.json(
        { success: false, error: 'This coupon has expired' },
        { status: 400 }
      );
    }

    if (coupon.used_count >= coupon.usage_limit) {
      return NextResponse.json(
        { success: false, error: 'This coupon has reached its usage limit' },
        { status: 400 }
      );
    }

    if (subtotal < coupon.minimum_order) {
      return NextResponse.json(
        {
          success: false,
          error: `Minimum order of $${coupon.minimum_order} required for this coupon`,
        },
        { status: 400 }
      );
    }

    const discount =
      coupon.discount_type === 'percentage'
        ? subtotal * (coupon.discount_value / 100)
        : coupon.discount_value;

    return NextResponse.json({
      success: true,
      data: {
        ...coupon,
        discount_amount: Math.min(discount, coupon.max_discount || discount),
      },
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid request' },
      { status: 400 }
    );
  }
}
