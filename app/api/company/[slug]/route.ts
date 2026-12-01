import { NextResponse, type NextRequest } from "next/server";
import { requireCompanyAdmin } from "@/utils/requireCompanyAdmin";
import { setCompanyClosed, deleteCompanyCompletely } from "@/utils/companyLifecycle";

// Fields a company admin may change from the settings page. Anything else in
// the request body (stripe ids, subscription status, slug, ...) is ignored.
const EDITABLE = [
  "name",
  "website_url",
  "industry",
  "contact_email",
  "contact_phone",
  "branding_colors",
  "logo_url",
  "scheduling_link",
  "scheduling_description",
] as const;

type Ctx = { params: Promise<{ slug: string }> };

// GET /api/company/:slug  — account details for the Account tab
export async function GET(req: NextRequest, { params }: Ctx) {
  const { slug } = await params;
  const auth = await requireCompanyAdmin(req, slug);
  if (!auth.ok) return auth.response;

  const [{ data: company }, { data: profile }, { data: authUser }] =
    await Promise.all([
      auth.db
        .from("companies")
        .select(
          "id, name, slug, created_at, subscription_status, subscription_plan, next_bill, closed_at, closed_reason"
        )
        .eq("id", auth.company.id)
        .single(),
      auth.db
        .from("users")
        .select("full_name, email, phone, role, created_at")
        .eq("id", auth.userId)
        .maybeSingle(),
      auth.db.auth.admin.getUserById(auth.userId),
    ]);

  return NextResponse.json({
    company,
    account: {
      full_name: profile?.full_name ?? null,
      email: profile?.email ?? authUser?.user?.email ?? null,
      phone: profile?.phone ?? null,
      role: profile?.role ?? null,
      created_at: profile?.created_at ?? authUser?.user?.created_at ?? null,
      last_sign_in_at: authUser?.user?.last_sign_in_at ?? null,
    },
  });
}

// PATCH /api/company/:slug  — save company settings
export async function PATCH(req: NextRequest, { params }: Ctx) {
  const { slug } = await params;
  const auth = await requireCompanyAdmin(req, slug);
  if (!auth.ok) return auth.response;

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const update: Record<string, unknown> = {};
  for (const key of EDITABLE) {
    if (key in body) update[key] = body[key] === "" ? null : body[key];
  }
  if (typeof update.name === "string" && !update.name.trim()) {
    return NextResponse.json(
      { error: "Company name can't be empty" },
      { status: 400 }
    );
  }
  if (Object.keys(update).length === 0) {
    return NextResponse.json({ error: "Nothing to update" }, { status: 400 });
  }

  const { data, error } = await auth.db
    .from("companies")
    .update(update)
    .eq("id", auth.company.id)
    .select()
    .single();

  if (error) {
    console.error("Company update failed:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ company: data });
}

// POST /api/company/:slug  { action: "close", reason? } | { action: "reopen" }
// Close = reversible: portal goes offline, subscription ends at period end,
// all data is kept. Reopen undoes it.
export async function POST(req: NextRequest, { params }: Ctx) {
  const { slug } = await params;
  const auth = await requireCompanyAdmin(req, slug);
  if (!auth.ok) return auth.response;

  const { action, reason } = await req.json().catch(() => ({}));
  if (action !== "close" && action !== "reopen") {
    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  }
  const r = await setCompanyClosed(auth.db, auth.company.id, action === "close", reason);
  if (!r.ok) return NextResponse.json({ error: r.error }, { status: r.status });
  return NextResponse.json({ success: true, action });
}

// DELETE /api/company/:slug  — permanently erase the company and its data
export async function DELETE(req: NextRequest, { params }: Ctx) {
  const { slug } = await params;
  const auth = await requireCompanyAdmin(req, slug);
  if (!auth.ok) return auth.response;

  const r = await deleteCompanyCompletely(auth.db, auth.company);
  if (!r.ok) return NextResponse.json({ error: r.error }, { status: r.status });

  // Sign the caller out if their own login was deleted.
  const res = NextResponse.json({ success: true });
  if (r.memberIds?.includes(auth.userId)) {
    for (const c of ["sb-access-token", "sb-refresh-token", "sb-expires-at"]) {
      res.cookies.delete({ name: c, path: "/" });
    }
  }
  return res;
}
