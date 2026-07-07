import { createClient } from '@supabase/supabase-js';

type SupabaseClientLike = ReturnType<typeof createClient>;

function getRequiredEnv(name: string): string {
  const v = process.env[name];
  if (!v) {
    throw new Error(
      `Missing required environment variable: ${name}. ` +
        `Set it in your environment (e.g. Vercel Project Settings).`
    );
  }
  return v;
}

// Server-side admin client factory.
// IMPORTANT: do not create this at module import time.
export function createSupabaseAdminClient(): SupabaseClientLike {
  const supabaseUrl = getRequiredEnv('NEXT_PUBLIC_SUPABASE_URL');
  const serviceRoleKey = getRequiredEnv('SUPABASE_SERVICE_ROLE_KEY');

  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}


