import { NextResponse } from "next/server";
import { createAdminClient } from "@/utils/supabaseAdmin";

// GET /api/admin/companies — every company with its key numbers.
// (Super admin only; enforced by middleware.)
export async function GET() {
  const db = createAdminClient();
  try {
    const [{ data: companies, error }, { data: assessments }, { data: users }] =
      await Promise.all([
        db.from("companies").select("*").order("created_at", { ascending: false }),
        db.from("assessments").select("company_id, email, completed_at").not("company_id", "is", null),
        db.from("users").select("company_id, role, email").not("company_id", "is", null),
      ]);
    if (error) throw error;

    const results = (companies || []).map((c: any) => {
      const mine = (assessments || []).filter((a: any) => a.company_id === c.id);
      const admins = (users || []).filter((u: any) => u.company_id === c.id);
      const status = c.closed_at
        ? "closed"
        : (c.subscription_status || "").toLowerCase() || "no_plan";
      return {
        id: c.id,
        slug: c.slug,
        name: c.name,
        logo_url: c.logo_url,
        primary: c.branding_colors?.primary || "#0D1E56",
        secondary: c.branding_colors?.secondary || "#9FB8CF",
        status, // active | trialing | past_due | canceled | incomplete | no_plan | closed
        created_at: c.created_at,
        next_bill: c.next_bill,
        trial_ends_at: c.trial_ends_at,
        plan: c.subscription_plan,
        admins: admins.length,
        admin: c.contact_email || admins[0]?.email || null,
        students: new Set(mine.map((a: any) => a.email).filter(Boolean)).size,
        assessments: mine.filter((a: any) => a.completed_at).length,
      };
    });

    return NextResponse.json({ companies: results });
  } catch (err: any) {
    console.error("Companies API error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
