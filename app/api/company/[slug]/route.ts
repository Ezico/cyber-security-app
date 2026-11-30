import { NextResponse, type NextRequest } from "next/server";
import { requireCompanyAdmin } from "@/utils/requireCompanyAdmin";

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

// DELETE /api/company/:slug  — delete the company (settings "danger zone")
export async function DELETE(req: NextRequest, { params }: Ctx) {
  const { slug } = await params;
  const auth = await requireCompanyAdmin(req, slug);
  if (!auth.ok) return auth.response;

  const { error } = await auth.db
    .from("companies")
    .delete()
    .eq("id", auth.company.id);

  if (error) {
    console.error("Company delete failed:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ success: true });
}
