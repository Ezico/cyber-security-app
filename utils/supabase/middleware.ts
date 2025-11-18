// utils/supabase/middleware.ts
import { createMiddlewareClient } from "@supabase/auth-helpers-nextjs";
import { NextRequest, NextResponse } from "next/server";

// This function lets you use Supabase in middleware
export function createClient(req: NextRequest, res?: NextResponse) {
  // Create the client using your Supabase URL and anon key
  return createMiddlewareClient({ req, res });
}
