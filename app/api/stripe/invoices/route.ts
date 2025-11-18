// app/api/stripe/invoices/route.ts
import { NextResponse } from "next/server";
import { createAdminClient } from "@/utils/supabaseAdmin";
import { stripe } from "@/utils/stripe";

export async function POST(req: Request) {
  const { slug } = await req.json();
  const supabase = createAdminClient();

  const { data: company, error } = await supabase
    .from("companies")
    .select("stripe_customer_id")
    .eq("slug", slug)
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
