import { NextResponse } from "next/server";
import { createAdminClient } from "@/utils/supabaseAdmin";

export async function GET() {
  const supabase = createAdminClient();

  try {
    // Fetch companies base info
    const { data: companies, error } = await supabase.from("companies").select(
      `
        id,
        name,
        created_at,
        subscription_plan,
        subscription_status,
        trial_ends_at,
        contact_email
      `
    );

    if (error) throw error;

    // For each company, fetch stats
    const results = await Promise.all(
      (companies || []).map(async (c: any) => {
        // 👥 Total users
        const { count: usersCount } = await supabase
          .from("users")
          .select("*", { count: "exact", head: true })
          .eq("company_id", c.id);

        // 🎓 Total students
        const { count: studentsCount } = await supabase
          .from("users")
          .select("*", { count: "exact", head: true })
          .eq("company_id", c.id)
          .eq("role", "student");

        // 📝 Completed assessments
        const { count: assessmentsCount } = await supabase
          .from("assessments")
          .select("*", { count: "exact", head: true })
          .eq("company_id", c.id)
          .not("completed_at", "is", null);

        return {
          id: c.id,
          name: c.name,
          initials: c.name
            .split(" ")
            .map((n: string) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2),
          color: "bg-primary", // 🔹 we can later randomize branding color
          status: c.subscription_status || "active",
          joined: new Date(c.created_at).toLocaleDateString(),
          users: usersCount ?? 0,
          students: studentsCount ?? 0,
          assessments: assessmentsCount ?? 0,
          plan: c.subscription_plan || "monthly",
          expiry: c.trial_ends_at
            ? new Date(c.trial_ends_at).toLocaleDateString()
            : "N/A",
          admin: c.contact_email || "N/A",
        };
      })
    );

    return NextResponse.json({ companies: results });
  } catch (err: any) {
    console.error("Companies API error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
