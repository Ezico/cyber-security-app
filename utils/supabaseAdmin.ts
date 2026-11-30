import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;

// The service-role key bypasses Row Level Security, so it must NEVER reach the
// browser. On the server (API routes, middleware) we use it; in the browser
// bundle we fall back to the public anon key and RLS policies apply.
const isServer = typeof window === "undefined";
const key = isServer
  ? process.env.SUPABASE_SERVICE_ROLE_KEY!
  : process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const createAdminClient = () =>
  createClient(
    supabaseUrl,
    key,
    isServer
      ? { auth: { persistSession: false, autoRefreshToken: false } }
      : undefined
  );
