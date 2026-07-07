import { NextRequest, NextResponse } from 'next/server';
import { createSupabaseAdminClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  const supabaseAdmin = createSupabaseAdminClient();

  try {
    const body = await request.json();
    const {
      email,
      phone,
      full_name,
      address_line1,
      address_line2,
      city,
      state,
      pincode,
      payment_method,
      notes,
      items,
      subtotal,
      shipping_cost,
      total,
    } = body;

    // Generate order number
    const orderNumber = await generateOrderNumber();

    // Create the order
    const { data: order, error: orderError } = await supabaseAdmin
      .from('orders')
      .insert({
        order_number: orderNumber,
        user_id: null, // Guest checkout
        status: 'pending',
        payment_status: payment_method === 'cod' ? 'pending' : 'pending',
        payment_method,
        subtotal,
        shipping_cost,
        discount: 0,
        tax: 0,
        total,
        shipping_address: {
          full_name,
          phone,
          address_line1,
          address_line2,
          city,
          state,
          pincode,
        },
        notes,
      })
      .select()
      .single();

    if (orderError) {
      console.error('Order creation error:', orderError);
      throw orderError;
    }

    // Create order items
    const orderItems = items.map((item: any) => ({
      order_id: order.id,
      product_id: item.product_id,
      product_name: item.product_name,
      product_image: item.product_image,
      quantity: item.quantity,
      price: item.price,
      total: item.total,
    }));

    const { error: itemsError } = await supabaseAdmin
      .from('order_items')
      .insert(orderItems);

    if (itemsError) {
      console.error('Order items creation error:', itemsError);
      throw itemsError;
    }

    // If COD, just return order success
    if (payment_method === 'cod') {
      return NextResponse.json({
        success: true,
        order_id: order.order_number,
      });
    }

    // If Razorpay, create Razorpay order
    if (payment_method === 'razorpay') {
      const razorpayOrder = await createRazorpayOrder(order.id, total);
      return NextResponse.json({
        success: true,
        order_id: order.order_number,
        order: razorpayOrder,
      });
    }

    return NextResponse.json({ success: true, order_id: order.order_number });
  } catch (error: any) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create order' },
      { status: 500 }
    );
  }
}

async function generateOrderNumber(): Promise<string> {
  const prefix = 'AME';
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `${prefix}${date}${random}`;
}

async function createRazorpayOrder(orderId: string, amount: number) {
  // Create Razorpay order using fetch
  // The actual Razorpay API call would go here
  // For now, return a mock response
  return {
    id: `order_${Date.now()}`,
    entity: 'order',
    amount: amount * 100, // Razorpay expects amount in paise
    amount_paid: 0,
    amount_due: amount * 100,
    currency: 'INR',
    receipt: orderId,
    status: 'created',
  };
}
