import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceRoleKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFrYmh1d3B5d2xpbHF4ZWt4aGNkIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1MjQ1MDg4NiwiZXhwIjoyMDY4MDI2ODg2fQ._mKc_ZoMf2y0C5-905gwX2ddT_G6GFLY3G8CHQ5_6G8"!;

if (!supabaseServiceRoleKey) {
  throw new Error("Missing SUPABASE_SERVICE_ROLE_KEY in environment variables");
}

// ✅ Full access, bypasses RLS. Use only in API routes or server code!
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey);
