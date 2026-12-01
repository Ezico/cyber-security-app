// app/api/stripe/invoices/route.ts
import { NextResponse, type NextRequest } from "next/server";
import { stripe } from "@/utils/stripe";
import { requireCompanyAdmin } from "@/utils/requireCompanyAdmin";

export async function POST(req: NextRequest) {
  const { slug } = await req.json().catch(() => ({}));

  // Only this company's own admin can see its invoices.
  const auth = await requireCompanyAdmin(req, slug);
  if (!auth.ok) return auth.response;

  const { data: company, error } = await auth.db
    .from("companies")
    .select("stripe_customer_id")
    .eq("id", auth.company.id)
    .single();

  if (error || !company?.stripe_customer_id) {
    return NextResponse.json({ invoices: [] });
  }

  const invoices = await stripe.invoices.list({
    customer: company.stripe_customer_id,
    limit: 10,
  });

  return NextResponse.json({
    invoices: invoices.data.map((inv) => ({
      id: inv.id,
      amount: inv.amount_paid,
      date: new Date(inv.created * 1000).toISOString(),
      status: inv.status,
      pdf_url: inv.invoice_pdf,
    })),
  });
}
