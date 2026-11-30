// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { createAdminClient } from "./utils/supabaseAdmin";

// Regular client (anon) – used only for auth verification
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
);

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Only protect /admin and /dashboard
  if (!pathname.startsWith("/admin") && !pathname.startsWith("/dashboard")) {
    return NextResponse.next();
  }

  const token = request.cookies.get("sb-access-token")?.value;

  if (!token) {
    const loginUrl = new URL("/auth/sign-in", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  try {
    // 1. Verify token with Supabase Auth
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(token);
    if (error || !user) {
      throw new Error("Invalid or expired token");
    }

    // 2. Get user profile from YOUR `users` table – using ADMIN client (bypasses RLS)
    const supabaseAdmin = createAdminClient(); // service role client
    const { data: userData, error: dbError } = await supabaseAdmin
      .from("users")
      .select("role, company_id, full_name")
      .eq("id", user.id)
      .single();

    if (dbError || !userData) {
      throw new Error("User not found in database");
    }

    // 3. Role-based access
    if (pathname.startsWith("/admin") && userData.role !== "super_admin") {
      return NextResponse.redirect(new URL("/unauthorized", request.url));
    }
    if (
      pathname.startsWith("/dashboard") &&
      userData.role !== "company_admin"
    ) {
      return NextResponse.redirect(new URL("/unauthorized", request.url));
    }

    // 4. (Optional) Pass user info via headers
    const response = NextResponse.next();
    response.headers.set("x-user-id", user.id);
    response.headers.set("x-user-role", userData.role);
    if (userData.company_id) {
      response.headers.set("x-company-id", userData.company_id);
    }

    return response;
  } catch (error) {
    console.error("Auth verification failed:", error);
    const loginUrl = new URL("/auth/sign-in", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }
}

export const config = {
  matcher: ["/admin/:path*", "/dashboard/:path*"],
};
