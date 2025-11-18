// app/api/stripe/checkout/route.ts
import { NextResponse } from "next/server";
import { createAdminClient } from "@/utils/supabaseAdmin";
import { stripe } from "@/utils/stripe";

export async function POST(req: Request) {
  try {
    const {
      successUrl,
      cancelUrl,
      slug,
      priceId,
      quantity = 1,
    } = await req.json();

    const supabase = createAdminClient();

    // fetch company
    const { data: company, error } = await supabase
      .from("companies")
      .select("id, stripe_customer_id, contact_email, name")
      .eq("slug", slug)
      .single();

    if (error || !company) {
      return NextResponse.json({ error: "Company not found" }, { status: 404 });
    }

    // ensure Stripe customer
    let customerId = company.stripe_customer_id;

    if (!customerId) {
      const customer = await stripe.customers.create({
        email: company.contact_email ?? undefined,
        name: company.name,
        metadata: { company: company.id },
      });

      customerId = customer.id;

      await supabase
        .from("companies")
        .update({ stripe_customer_id: customerId })
        .eq("slug", slug);
    }

    // create checkout session
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      mode: "subscription",
      payment_method_types: ["card"],
      line_items: [
        {
          price: priceId,
          quantity,
        },
      ],
      success_url: successUrl,
      cancel_url: cancelUrl,
      subscription_data: {
        metadata: { company: company.id },
      },
    });
    console.log(session);
    return NextResponse.json({ url: session.url });
  } catch (err: any) {
    console.error("Checkout error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
