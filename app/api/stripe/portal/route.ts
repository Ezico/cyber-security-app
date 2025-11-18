// app/api/stripe/portal/route.ts
import { NextResponse } from "next/server";
import { createAdminClient } from "@/utils/supabaseAdmin";
import { stripe } from "@/utils/stripe";

export async function POST(req: Request) {
  try {
    const { cancelUrl, slug } = await req.json();
    const supabase = createAdminClient();

    const { data: company } = await supabase
      .from("companies")
      .select("stripe_customer_id")
      .eq("slug", slug)
      .single();

    if (!company?.stripe_customer_id) {
      return NextResponse.json(
        { error: "No Stripe customer found" },
        { status: 404 }
      );
    }

    const portalSession = await stripe.billingPortal.sessions.create({
      customer: company.stripe_customer_id,
      return_url: cancelUrl,
    });

    return NextResponse.json({ url: portalSession.url });
  } catch (err: any) {
    console.error("Portal error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
