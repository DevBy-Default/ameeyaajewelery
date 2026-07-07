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

// Browser-safe client factory.
// Validates NEXT_PUBLIC_* env vars at call time to avoid build-time crashes.
export function createSupabaseBrowserClient(): SupabaseClientLike {
  const supabaseUrl = getRequiredEnv('NEXT_PUBLIC_SUPABASE_URL');
  const supabaseAnonKey = getRequiredEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY');

  return createClient(supabaseUrl, supabaseAnonKey);
}


