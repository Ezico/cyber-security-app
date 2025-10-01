// app/api/admin/companies/[id]/dashboard/route.ts
import { createAdminClient } from "@/utils/supabaseAdmin";
import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const supabase = createAdminClient();
  const companyId = params.id;

  try {
    // ✅ Get total students
    const { count: totalStudents } = await supabase
      .from("users")
      .select("*", { count: "exact", head: true })
      .eq("company_id", companyId);

    // ✅ Get assessments completed
    const { count: totalAssessments } = await supabase
      .from("assessments")
      .select("*", { count: "exact", head: true })
      .eq("company_id", companyId)
      .eq("status", "completed");

    // ✅ Average match score
    const { data: scores } = await supabase
      .from("assessments")
      .select("match_score")
      .eq("company_id", companyId)
      .eq("status", "completed");

    const avgMatchScore =
      scores && scores.length > 0
        ? Math.round(
            scores.reduce((a, b) => a + b.match_score, 0) / scores.length
          )
        : 0;

    // ✅ Top 10 Students
    const { data: topStudents } = await supabase
      .from("assessments")
      .select(
        "student_id, match_score, recommended_role, students(name, email)"
      )
      .eq("company_id", companyId)
      .eq("status", "completed")
      .order("match_score", { ascending: false })
      .limit(10);

    // ✅ Recent activity (last 5)
    const { data: recentActivity } = await supabase
      .from("assessments")
      .select("id, student_id, match_score, completed_at, students(name)")
      .eq("company_id", companyId)
      .order("completed_at", { ascending: false })
      .limit(5);

    return NextResponse.json({
      totalStudents,
      totalAssessments,
      avgMatchScore,
      topStudents,
      recentActivity,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to load dashboard data" },
      { status: 500 }
    );
  }
}
