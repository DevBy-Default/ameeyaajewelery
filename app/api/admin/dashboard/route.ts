import { NextRequest, NextResponse } from 'next/server';
import { createSupabaseAdminClient } from '@/lib/supabase/server';

export async function GET(_request: NextRequest) {
  const supabaseAdmin = createSupabaseAdminClient();

  try {
    const [ordersData, productsData, recentOrdersData] = await Promise.all([
      supabaseAdmin.from('orders').select('total, status'),
      supabaseAdmin.from('products').select('id', { count: 'exact', head: true }),
      supabaseAdmin
        .from('orders')
        .select('id, order_number, status, total, created_at')
        .order('created_at', { ascending: false })
        .limit(5),
    ]);

    const totalOrders = (ordersData.data || []).length;
    const totalRevenue = (ordersData.data || []).reduce(
      (sum: number, order: any) => sum + (order?.total || 0),
      0
    );
    const pendingOrders = (ordersData.data || []).filter(
      (o: any) => o?.status === 'pending'
    ).length;


    return NextResponse.json({
      stats: {
        totalOrders,
        totalRevenue,
        totalProducts: productsData.count || 0,
        pendingOrders,
      },
      recentOrders: recentOrdersData.data || [],
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || 'Failed to load admin dashboard' },
      { status: 500 }
    );
  }
}

