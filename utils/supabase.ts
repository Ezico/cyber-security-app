import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;

// Server: service-role key (bypasses RLS). Browser: public anon key (RLS applies).
// The service-role key is read from a non-NEXT_PUBLIC_ env var, so Next.js never
// inlines it into client JavaScript.
const isServer = typeof window === "undefined";
const key = isServer
  ? process.env.SUPABASE_SERVICE_ROLE_KEY
  : process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !key) {
  throw new Error(
    isServer
      ? "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment variables"
      : "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY in environment variables"
  );
}

// Server: full access, bypasses RLS. Browser: anon access governed by RLS.
export const supabaseAdmin = createClient(
  supabaseUrl,
  key,
  isServer
    ? { auth: { persistSession: false, autoRefreshToken: false } }
    : undefined
);
