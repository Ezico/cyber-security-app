// app/api/admin/dashboard/route.ts
import { createAdminClient } from "@/utils/supabaseAdmin";
import { NextResponse } from "next/server";

function calcGrowth(current: number, previous: number): number {
  // If previous is not a finite number or zero -> return 0 (no growth calculable)
  if (!Number.isFinite(previous) || previous === 0) return 0;
  return ((current - previous) / previous) * 100;
}

export async function GET() {
  const supabase = createAdminClient();

  try {
    // -----------------------
    // Charts (leave RPCs as-is)
    // -----------------------
    const { data: companiesChartData, error: companiesChartErr } =
      await supabase.rpc("companies_growth");
    if (companiesChartErr) throw companiesChartErr;

    const { data: usersByCompanyData, error: usersByCompanyErr } =
      await supabase.rpc("users_by_company");
    if (usersByCompanyErr) throw usersByCompanyErr;

    const { data: assessmentsChartData, error: assessmentsChartErr } =
      await supabase.rpc("assessments_over_time");
    if (assessmentsChartErr) throw assessmentsChartErr;

    // -----------------------
    // KPI counts (coerce to numbers safely)
    // -----------------------
    // company totals
    const totalCompaniesResp = await supabase
      .from("companies")
      .select("*", { count: "exact", head: true });
    const totalCompanies = Number(totalCompaniesResp.count ?? 0);

    // users totals
    const totalUsersResp = await supabase
      .from("users")
      .select("*", { count: "exact", head: true });
    const totalUsers = Number(totalUsersResp.count ?? 0);

    // students totals
    const totalStudentsResp = await supabase
      .from("users")
      .select("*", { count: "exact", head: true })
      .eq("role", "student");
    const totalStudents = Number(totalStudentsResp.count ?? 0);

    // completed assessments totals (use completed_at IS NOT NULL)
    const completedResp = await supabase
      .from("assessments")
      .select("*", { count: "exact", head: true })
      .not("completed_at", "is", null);
    const completedAssessments = Number(completedResp.count ?? 0);

    // -----------------------
    // Growth (previous month) - safe numeric coercion
    // -----------------------
    const now = new Date();
    const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);

    const companiesLastResp = await supabase
      .from("companies")
      .select("*", { count: "exact", head: true })
      .gte("created_at", startOfLastMonth.toISOString())
      .lte("created_at", endOfLastMonth.toISOString());
    const companiesLastMonth = Number(companiesLastResp.count ?? 0);
    const companiesGrowthRate = calcGrowth(totalCompanies, companiesLastMonth);

    const usersLastResp = await supabase
      .from("users")
      .select("*", { count: "exact", head: true })
      .gte("created_at", startOfLastMonth.toISOString())
      .lte("created_at", endOfLastMonth.toISOString());
    const usersLastMonth = Number(usersLastResp.count ?? 0);
    const usersGrowthRate = calcGrowth(totalUsers, usersLastMonth);

    const studentsLastResp = await supabase
      .from("users")
      .select("*", { count: "exact", head: true })
      .eq("role", "student")
      .gte("created_at", startOfLastMonth.toISOString())
      .lte("created_at", endOfLastMonth.toISOString());
    const studentsLastMonth = Number(studentsLastResp.count ?? 0);
    const studentsGrowthRate = calcGrowth(totalStudents, studentsLastMonth);

    const completedLastResp = await supabase
      .from("assessments")
      .select("*", { count: "exact", head: true })
      .not("completed_at", "is", null)
      .gte("completed_at", startOfLastMonth.toISOString())
      .lte("completed_at", endOfLastMonth.toISOString());
    const completedLastMonth = Number(completedLastResp.count ?? 0);
    const assessmentsGrowth = calcGrowth(
      completedAssessments,
      completedLastMonth
    );

    // -----------------------
    // Return structured, numeric-safe response
    // -----------------------
    return NextResponse.json({
      kpis: {
        totalCompanies,
        companiesGrowth: Number.isFinite(companiesGrowthRate)
          ? companiesGrowthRate
          : 0,
        totalUsers,
        usersGrowth: Number.isFinite(usersGrowthRate) ? usersGrowthRate : 0,
        totalStudents,
        studentsGrowth: Number.isFinite(studentsGrowthRate)
          ? studentsGrowthRate
          : 0,
        completedAssessments,
        assessmentsGrowth: Number.isFinite(assessmentsGrowth)
          ? assessmentsGrowth
          : 0,
      },
      charts: {
        companiesGrowth: companiesChartData ?? [],
        usersByCompany: usersByCompanyData ?? [],
        assessmentsOverTime: assessmentsChartData ?? [],
      },
    });
  } catch (err: any) {
    console.error("Admin dashboard API error:", err);
    return NextResponse.json(
      { error: err?.message ?? "Unknown error" },
      { status: 500 }
    );
  }
}
