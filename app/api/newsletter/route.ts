import { NextRequest, NextResponse } from 'next/server';
import { createSupabaseAdminClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  const supabaseAdmin = createSupabaseAdminClient();

  try {
    const body = await request.json();
    const { email } = body;

    if (!email || typeof email !== 'string') {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    // Check if already subscribed
    const { data: existing } = await supabaseAdmin
      .from('newsletter')
      .select('*')
      .eq('email', email)
      .maybeSingle();

    if (existing) {
      if (existing.is_active) {
        return NextResponse.json({ success: true, message: 'Already subscribed' });
      } else {
        // Reactivate subscription
        const { error } = await supabaseAdmin
          .from('newsletter')
          .update({ is_active: true, unsubscribed_at: null })
          .eq('email', email);

        if (error) throw error;
        return NextResponse.json({ success: true, message: 'Resubscribed successfully' });
      }
    }

    // New subscription
    const { error } = await supabaseAdmin.from('newsletter').insert({
      email,
      is_active: true,
    });

    if (error) throw error;

    // In production, you would send a welcome email here

    return NextResponse.json({ success: true, message: 'Subscribed successfully' });
  } catch (error: any) {
    console.error('Newsletter error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to subscribe' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    const { error } = await supabaseAdmin
      .from('newsletter')
      .update({ is_active: false, unsubscribed_at: new Date().toISOString() })
      .eq('email', email);

    if (error) throw error;

    return NextResponse.json({ success: true, message: 'Unsubscribed successfully' });
  } catch (error: any) {
    console.error('Unsubscribe error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to unsubscribe' },
      { status: 500 }
    );
  }
}
