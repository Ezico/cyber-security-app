// app/api/auth/logout/route.ts
import { NextResponse } from "next/server";

export async function POST() {
  const res = NextResponse.json({ ok: true });

  // clear cookies
  res.cookies.delete("sb-access-token", { path: "/" });
  res.cookies.delete("sb-refresh-token", { path: "/" });
  res.cookies.delete("sb-expires-at", { path: "/" });

  return res;
}
