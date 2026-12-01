// app/api/admin/dashboard/route.ts
import { createAdminClient } from "@/utils/supabaseAdmin";
import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-06-20",
});

export async function GET() {
  const supabase = createAdminClient();

  try {
    // 🧭 Date Ranges (UTC)
    const now = new Date();
    const currentYear = now.getUTCFullYear();
    const currentMonth = now.getUTCMonth();

    // Current month ranges
    const startOfCurrentMonth = new Date(
      Date.UTC(currentYear, currentMonth, 1)
    );
    const endOfCurrentMonth = new Date(
      Date.UTC(currentYear, currentMonth + 1, 0, 23, 59, 59)
    );

    // Last month ranges
    const startOfLastMonth = new Date(
      Date.UTC(currentYear, currentMonth - 1, 1)
    );
    const endOfLastMonth = new Date(
      Date.UTC(currentYear, currentMonth, 0, 23, 59, 59)
    );

    // 🤑 STRIPE SALES DATA
    let totalSalesCurrentMonth = 0;
    let totalSalesLastMonth = 0;
    let salesGrowthRate = 0;

    try {
      // Get current month revenue
      const currentMonthInvoices = await stripe.invoices.list({
        created: {
          gte: Math.floor(startOfCurrentMonth.getTime() / 1000),
        },
        status: "paid",
        limit: 100,
      });

      totalSalesCurrentMonth = currentMonthInvoices.data.reduce(
        (sum, invoice) => sum + invoice.amount_paid,
        0
      );

      // Get last month revenue
      const lastMonthInvoices = await stripe.invoices.list({
        created: {
          gte: Math.floor(startOfLastMonth.getTime() / 1000),
          lte: Math.floor(endOfLastMonth.getTime() / 1000),
        },
        status: "paid",
        limit: 100,
      });

      totalSalesLastMonth = lastMonthInvoices.data.reduce(
        (sum, invoice) => sum + invoice.amount_paid,
        0
      );

      // Calculate growth rate
      const calcGrowth = (current: number, previous: number) => {
        if (!previous || previous === 0) return current > 0 ? 100 : 0;
        return ((current - previous) / previous) * 100;
      };

      salesGrowthRate = calcGrowth(totalSalesCurrentMonth, totalSalesLastMonth);
    } catch (stripeError) {
      console.error("Stripe API error:", stripeError);
    }

    // -----------------------
    // 🧮 ALL-TIME COUNTS
    // -----------------------

    // Total Companies (All Time)
    const totalCompaniesResp = await supabase
      .from("companies")
      .select("*", { count: "exact", head: true });
    const totalCompanies = Number(totalCompaniesResp.count ?? 0);

    // Total Users (All Time)
    const totalUsersResp = await supabase
      .from("users")
      .select("*", { count: "exact", head: true });
    const totalUsers = Number(totalUsersResp.count ?? 0);

    // Total Students (All Time)
    const totalStudentsResp = await supabase
      .from("users")
      .select("*", { count: "exact", head: true })
      .eq("role", "student");
    const totalStudents = Number(totalStudentsResp.count ?? 0);

    // Completed Assessments (All Time)
    const completedResp = await supabase
      .from("assessments")
      .select("*", { count: "exact", head: true })
      .not("completed_at", "is", null);
    const completedAssessments = Number(completedResp.count ?? 0);

    // -----------------------
    // 📈 MONTHLY GROWTH CALCULATIONS
    // -----------------------
    const calcGrowth = (
      currentMonthCount: number,
      previousMonthCount: number
    ) => {
      if (!previousMonthCount || previousMonthCount === 0) {
        return currentMonthCount > 0 ? 100 : 0;
      }
      return (
        ((currentMonthCount - previousMonthCount) / previousMonthCount) * 100
      );
    };

    // Companies Growth (New companies this month vs last month)
    const companiesCurrentMonthResp = await supabase
      .from("companies")
      .select("*", { count: "exact", head: true })
      .gte("created_at", startOfCurrentMonth.toISOString())
      .lte("created_at", endOfCurrentMonth.toISOString());
    const companiesCurrentMonth = Number(companiesCurrentMonthResp.count ?? 0);

    const companiesLastMonthResp = await supabase
      .from("companies")
      .select("*", { count: "exact", head: true })
      .gte("created_at", startOfLastMonth.toISOString())
      .lte("created_at", endOfLastMonth.toISOString());
    const companiesLastMonth = Number(companiesLastMonthResp.count ?? 0);

    const companiesGrowthRate = calcGrowth(
      companiesCurrentMonth,
      companiesLastMonth
    );

    // Users Growth (New users this month vs last month)
    const usersCurrentMonthResp = await supabase
      .from("users")
      .select("*", { count: "exact", head: true })
      .gte("created_at", startOfCurrentMonth.toISOString())
      .lte("created_at", endOfCurrentMonth.toISOString());
    const usersCurrentMonth = Number(usersCurrentMonthResp.count ?? 0);

    const usersLastMonthResp = await supabase
      .from("users")
      .select("*", { count: "exact", head: true })
      .gte("created_at", startOfLastMonth.toISOString())
      .lte("created_at", endOfLastMonth.toISOString());
    const usersLastMonth = Number(usersLastMonthResp.count ?? 0);

    const usersGrowthRate = calcGrowth(usersCurrentMonth, usersLastMonth);

    // Students Growth (New students this month vs last month)
    const studentsCurrentMonthResp = await supabase
      .from("users")
      .select("*", { count: "exact", head: true })
      .eq("role", "student")
      .gte("created_at", startOfCurrentMonth.toISOString())
      .lte("created_at", endOfCurrentMonth.toISOString());
    const studentsCurrentMonth = Number(studentsCurrentMonthResp.count ?? 0);

    const studentsLastMonthResp = await supabase
      .from("users")
      .select("*", { count: "exact", head: true })
      .eq("role", "student")
      .gte("created_at", startOfLastMonth.toISOString())
      .lte("created_at", endOfLastMonth.toISOString());
    const studentsLastMonth = Number(studentsLastMonthResp.count ?? 0);

    const studentsGrowthRate = calcGrowth(
      studentsCurrentMonth,
      studentsLastMonth
    );

    // Assessments Growth (Completed assessments this month vs last month)
    const assessmentsCurrentMonthResp = await supabase
      .from("assessments")
      .select("*", { count: "exact", head: true })
      .not("completed_at", "is", null)
      .gte("completed_at", startOfCurrentMonth.toISOString())
      .lte("completed_at", endOfCurrentMonth.toISOString());
    const assessmentsCurrentMonth = Number(
      assessmentsCurrentMonthResp.count ?? 0
    );

    const assessmentsLastMonthResp = await supabase
      .from("assessments")
      .select("*", { count: "exact", head: true })
      .not("completed_at", "is", null)
      .gte("completed_at", startOfLastMonth.toISOString())
      .lte("completed_at", endOfLastMonth.toISOString());
    const assessmentsLastMonth = Number(assessmentsLastMonthResp.count ?? 0);

    const assessmentsGrowthRate = calcGrowth(
      assessmentsCurrentMonth,
      assessmentsLastMonth
    );

    // -----------------------
    // 📊 ASSESSMENTS OVER TIME CHART DATA (FIXED - 12 MONTHS)
    // -----------------------

    // Generate last 12 months including current month
    const months = [];
    const assessmentsChartData = [];

    for (let i = 11; i >= 0; i--) {
      const date = new Date(currentYear, currentMonth - i, 1);
      const monthYear = date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
      });
      months.push(monthYear);

      // Initialize with 0 for all months
      assessmentsChartData.push({
        month: monthYear,
        count: 0,
      });
    }

    // Get completed assessments for the last 12 months
    const twelveMonthsAgo = new Date(currentYear, currentMonth - 11, 1);
    const { data: assessmentsOverTime, error: assessmentsOverTimeError } =
      await supabase
        .from("assessments")
        .select("completed_at")
        .not("completed_at", "is", null)
        .gte("completed_at", twelveMonthsAgo.toISOString());

    if (assessmentsOverTimeError) {
      console.error(
        "Error fetching assessments over time:",
        assessmentsOverTimeError
      );
      throw assessmentsOverTimeError;
    }

    // Count assessments by month
    assessmentsOverTime?.forEach((assessment) => {
      const date = new Date(assessment.completed_at);
      const monthYear = date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
      });

      // Find and increment the count for this month
      const monthData = assessmentsChartData.find((m) => m.month === monthYear);
      if (monthData) {
        monthData.count++;
      }
    });

    // -----------------------
    // 📊 COMPANIES GROWTH OVER TIME (FIXED - 12 MONTHS)
    // -----------------------

    const companiesChartData = [];

    for (let i = 11; i >= 0; i--) {
      const date = new Date(currentYear, currentMonth - i, 1);
      const monthYear = date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
      });

      companiesChartData.push({
        month: monthYear,
        total: 0,
      });
    }

    // Get companies created in the last 12 months
    const { data: companiesOverTime, error: companiesOverTimeError } =
      await supabase
        .from("companies")
        .select("created_at")
        .gte("created_at", twelveMonthsAgo.toISOString());

    if (companiesOverTimeError) {
      console.error(
        "Error fetching companies over time:",
        companiesOverTimeError
      );
      throw companiesOverTimeError;
    }

    // Count companies by month
    companiesOverTime?.forEach((company) => {
      const date = new Date(company.created_at);
      const monthYear = date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
      });

      // Find and increment the count for this month
      const monthData = companiesChartData.find((m) => m.month === monthYear);
      if (monthData) {
        monthData.total++;
      }
    });

    // -----------------------
    // 📊 TOP COMPANIES BY ASSESSMENT COUNT
    // -----------------------

    // Two plain queries instead of an embedded join, so this doesn't depend on
    // a foreign key between assessments and companies existing.
    const [
      { data: topCompaniesData, error: topCompaniesError },
      { data: allCompanies, error: allCompaniesError },
    ] = await Promise.all([
      supabase
        .from("assessments")
        .select("company_id")
        .not("company_id", "is", null),
      supabase.from("companies").select("id, name, slug"),
    ]);

    if (topCompaniesError || allCompaniesError) {
      const err = topCompaniesError || allCompaniesError;
      console.error("Error fetching top companies data:", err);
      throw err;
    }

    const companyById = new Map(
      (allCompanies || []).map((c: any) => [c.id, c])
    );

    // Count assessments per company
    const companyAssessmentCounts: {
      [key: string]: { id: string; name: string; slug: string; count: number };
    } = {};

    topCompaniesData?.forEach((assessment: any) => {
      const companyId = assessment.company_id;
      const company = companyById.get(companyId) as any;
      if (!company) return; // assessment for a deleted company
      const companyName = company.name || "Unknown Company";
      const companySlug = company.slug || "unknown";

      if (companyAssessmentCounts[companyId]) {
        companyAssessmentCounts[companyId].count++;
      } else {
        companyAssessmentCounts[companyId] = {
          id: companyId,
          name: companyName,
          slug: companySlug,
          count: 1,
        };
      }
    });

    // Convert to array and sort by count (descending), then take top 5
    const usersByCompanyData = Object.values(companyAssessmentCounts)
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)
      .map((company) => ({
        id: company.id,
        name: company.name,
        count: company.count,
        slug: company.slug,
      }));

    // -----------------------
    // ✅ STRUCTURED RETURN
    // -----------------------
    return NextResponse.json({
      kpis: {
        // All-time totals
        totalCompanies,
        totalUsers,
        totalStudents,
        completedAssessments,

        // Monthly growth percentages
        companiesGrowth: Math.round(companiesGrowthRate),
        usersGrowth: Math.round(usersGrowthRate),
        studentsGrowth: Math.round(studentsGrowthRate),
        assessmentsGrowth: Math.round(assessmentsGrowthRate),

        // Monthly sales data
        totalSales: totalSalesCurrentMonth,
        salesGrowth: Math.round(salesGrowthRate),

        // Monthly counts for debugging
        monthlyStats: {
          companies: {
            current: companiesCurrentMonth,
            previous: companiesLastMonth,
          },
          users: {
            current: usersCurrentMonth,
            previous: usersLastMonth,
          },
          students: {
            current: studentsCurrentMonth,
            previous: studentsLastMonth,
          },
          assessments: {
            current: assessmentsCurrentMonth,
            previous: assessmentsLastMonth,
          },
        },
      },
      charts: {
        companiesGrowth: companiesChartData,
        usersByCompany: usersByCompanyData,
        assessmentsOverTime: assessmentsChartData,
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
