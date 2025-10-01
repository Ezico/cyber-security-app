// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  // only protect /admin routes
  if (!req.nextUrl.pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  // read our cookie set by the session API
  const token = req.cookies.get("sb-access-token")?.value;

  if (!token) {
    // not authenticated — redirect to login
    const loginUrl = new URL("/auth/sign-in", req.url);
    // optionally include original url to return after login:
    loginUrl.searchParams.set("redirect", req.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  // token exists — allow. (If you want token verification, you can validate it here.)
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
