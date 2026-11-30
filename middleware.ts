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

// Protected areas:
//   /admin/*       pages  – super_admin only
//   /api/admin/*   API    – super_admin only (JSON errors, no redirects)
//   /dashboard/*   pages  – company_admin only
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isAdminApi = pathname.startsWith("/api/admin");
  const isAdminPage = pathname.startsWith("/admin");
  const isDashboard = pathname.startsWith("/dashboard");

  if (!isAdminApi && !isAdminPage && !isDashboard) {
    return NextResponse.next();
  }

  const deny = (status: 401 | 403, error: string) => {
    if (isAdminApi) return NextResponse.json({ error }, { status });
    if (status === 403) {
      return NextResponse.redirect(new URL("/unauthorized", request.url));
    }
    const loginUrl = new URL("/auth/sign-in", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  };

  const token = request.cookies.get("sb-access-token")?.value;
  if (!token) return deny(401, "Not signed in");

  try {
    // 1. Verify token with Supabase Auth
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(token);
    if (error || !user) return deny(401, "Session expired, please sign in again");

    // 2. Get user profile from the `users` table (service role, bypasses RLS)
    const supabaseAdmin = createAdminClient();
    const { data: userData, error: dbError } = await supabaseAdmin
      .from("users")
      .select("role, company_id, full_name")
      .eq("id", user.id)
      .single();

    if (dbError || !userData) return deny(401, "User profile not found");

    // 3. Role-based access
    if ((isAdminApi || isAdminPage) && userData.role !== "super_admin") {
      return deny(403, "Super admin access required");
    }
    if (isDashboard && userData.role !== "company_admin") {
      return deny(403, "Company admin access required");
    }

    // 4. Pass user info via headers
    const response = NextResponse.next();
    response.headers.set("x-user-id", user.id);
    response.headers.set("x-user-role", userData.role);
    if (userData.company_id) {
      response.headers.set("x-company-id", userData.company_id);
    }
    return response;
  } catch (error) {
    console.error("Auth verification failed:", error);
    return deny(401, "Authentication failed");
  }
}

export const config = {
  matcher: ["/admin/:path*", "/dashboard/:path*", "/api/admin/:path*"],
};
