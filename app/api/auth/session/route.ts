// app/api/auth/session/route.ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { access_token, refresh_token, expires_at } = body;

    if (!access_token || !refresh_token) {
      return NextResponse.json({ error: "Missing tokens" }, { status: 400 });
    }

    const secure = process.env.NODE_ENV === "production";
    // calculate maxAge in seconds if expires_at present (expires_at is unix seconds)
    const now = Math.floor(Date.now() / 1000);
    const maxAge = expires_at
      ? Math.max(0, Number(expires_at) - now)
      : undefined;

    const res = NextResponse.json({ ok: true });

    // HttpOnly cookies so middleware (server) can read them but JS cannot
    res.cookies.set("sb-access-token", access_token, {
      httpOnly: true,
      secure,
      sameSite: "lax",
      path: "/",
      ...(maxAge ? { maxAge } : {}),
    });

    res.cookies.set("sb-refresh-token", refresh_token, {
      httpOnly: true,
      secure,
      sameSite: "lax",
      path: "/",
      // refresh token lifetime longer; no maxAge set here optionally
    });

    // optional: store expires_at non-httpOnly (for debugging) — not necessary
    res.cookies.set("sb-expires-at", String(expires_at ?? ""), {
      httpOnly: false,
      secure,
      sameSite: "lax",
      path: "/",
      ...(maxAge ? { maxAge } : {}),
    });

    return res;
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message ?? "Failed to set session cookies" },
      { status: 500 }
    );
  }
}
