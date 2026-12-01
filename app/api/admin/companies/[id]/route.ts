import { NextResponse } from "next/server";
import { createAdminClient } from "@/utils/supabaseAdmin";
import { setCompanyClosed, deleteCompanyCompletely } from "@/utils/companyLifecycle";

// Super admin only (enforced by middleware for /api/admin/*).
type Ctx = { params: Promise<{ id: string }> };

// GET — one company plus its numbers
export async function GET(_req: Request, { params }: Ctx) {
  const { id } = await params;
  const db = createAdminClient();

  const { data, error } = await db.from("companies").select("*").eq("id", id).single();
  if (error || !data) {
    return NextResponse.json({ error: "Company not found" }, { status: 404 });
  }

  const [{ data: assessments }, { data: admins }] = await Promise.all([
    db.from("assessments").select("email, completed_at").eq("company_id", id),
    db.from("users").select("email, full_name, role").eq("company_id", id),
  ]);

  return NextResponse.json({
    ...data,
    stats: {
      students: new Set((assessments || []).map((a: any) => a.email).filter(Boolean)).size,
      assessments: (assessments || []).filter((a: any) => a.completed_at).length,
      lastAssessmentAt:
        (assessments || [])
          .map((a: any) => a.completed_at)
          .filter(Boolean)
          .sort()
          .pop() ?? null,
    },
    admins: admins || [],
  });
}

// Fields a super admin may edit here. Stripe-synced fields (status, plan,
// next bill, Stripe ids) are deliberately not editable: the webhook owns them.
const EDITABLE = [
  "trial_ends_at",
  "remaining_seats",
  "website_url",
  "industry",
  "contact_email",
  "contact_phone",
] as const;

// PATCH — save editable fields
export async function PATCH(req: Request, { params }: Ctx) {
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const update: Record<string, unknown> = {};
  for (const k of EDITABLE) {
    if (k in body) update[k] = body[k] === "" ? null : body[k];
  }
  if ("remaining_seats" in update && update.remaining_seats !== null) {
    const n = Number(update.remaining_seats);
    if (!Number.isInteger(n) || n < 0) {
      return NextResponse.json({ error: "Seats must be a whole number" }, { status: 400 });
    }
    update.remaining_seats = n;
  }
  if (!Object.keys(update).length) {
    return NextResponse.json({ error: "Nothing to update" }, { status: 400 });
  }

  const db = createAdminClient();
  const { data, error } = await db.from("companies").update(update).eq("id", id).select().single();
  if (error) {
    console.error("Error updating company:", error);
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  return NextResponse.json(data);
}

// POST { action: "suspend" | "reactivate" | "delete", reason? }
//   suspend    -> same as the company closing its account (portal offline,
//                 plan stops renewing, data kept)
//   reactivate -> reopen
//   delete     -> permanent erase (cancels Stripe, removes all data)
export async function POST(req: Request, { params }: Ctx) {
  const { id } = await params;
  const { action, reason } = await req.json().catch(() => ({}));
  const db = createAdminClient();

  const { data: company } = await db.from("companies").select("id, slug").eq("id", id).single();
  if (!company) return NextResponse.json({ error: "Company not found" }, { status: 404 });

  let r;
  if (action === "suspend") r = await setCompanyClosed(db, id, true, reason || "Suspended by Cyber Career Paths");
  else if (action === "reactivate") r = await setCompanyClosed(db, id, false);
  else if (action === "delete") r = await deleteCompanyCompletely(db, company);
  else return NextResponse.json({ error: "Invalid action" }, { status: 400 });

  if (!r.ok) return NextResponse.json({ error: r.error }, { status: r.status });
  return NextResponse.json({ success: true, action });
}
