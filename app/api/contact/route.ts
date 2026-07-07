import { NextRequest, NextResponse } from 'next/server';
import { createSupabaseAdminClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  const supabaseAdmin = createSupabaseAdminClient();

  try {
    const body = await request.json();
    const { name, email, phone, subject, message } = body;

    // Store in contact_messages table
    const { error } = await supabaseAdmin.from('contact_messages').insert({
      name,
      email,
      phone: phone || null,
      subject: subject || null,
      message,
      is_read: false,
    });

    if (error) {
      throw error;
    }

    // In a production environment, you would also send an email notification
    // to the admin about the new contact message

    return NextResponse.json({ success: true, message: 'Contact message saved' });
  } catch (error: any) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to submit contact form' },
      { status: 500 }
    );
  }
}
