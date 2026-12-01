import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { createAdminClient } from "@/utils/supabaseAdmin";

type Ok = {
  ok: true;
  userId: string;
  company: { id: string; slug: string; name: string };
  db: ReturnType<typeof createAdminClient>;
};
type Fail = { ok: false; response: NextResponse };

/**
 * Server-side check that the signed-in user may manage the company `slug`:
 * a company_admin whose users.company_id is that company. Super admins are
 * deliberately not allowed: they manage companies through /api/admin, and
 * don't act inside a company's own account (billing, settings, closing).
 * Reads the same `sb-access-token` cookie the middleware uses.
 * On success returns a service-role client for the writes.
 */
export async function requireCompanyAdmin(
  req: NextRequest,
  slug: string
): Promise<Ok | Fail> {
  const fail = (status: number, error: string): Fail => ({
    ok: false,
    response: NextResponse.json({ error }, { status }),
  });

  const token =
    req.cookies.get("sb-access-token")?.value ||
    req.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return fail(401, "Not signed in");

  const auth = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
  const {
    data: { user },
    error: authError,
  } = await auth.auth.getUser(token);
  if (authError || !user) return fail(401, "Session expired, please sign in again");

  const db = createAdminClient();

  const { data: company } = await db
    .from("companies")
    .select("id, slug, name")
    .eq("slug", slug)
    .maybeSingle();
  if (!company) return fail(404, "Company not found");

  const { data: profile } = await db
    .from("users")
    .select("role, company_id")
    .eq("id", user.id)
    .maybeSingle();

  const allowed =
    profile?.role === "company_admin" && profile.company_id === company.id;
  if (!allowed) return fail(403, "You don't have access to this company");

  return { ok: true, userId: user.id, company, db };
}
