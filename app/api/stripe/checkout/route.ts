// app/api/stripe/checkout/route.ts
import { NextResponse, type NextRequest } from "next/server";
import { stripe } from "@/utils/stripe";
import { requireCompanyAdmin } from "@/utils/requireCompanyAdmin";

export async function POST(req: NextRequest) {
  try {
    const { successUrl, cancelUrl, slug } = await req.json();

    // The plan price comes from server config, never from the browser.
    const priceId = process.env.STRIPE_MONTHLY_PRICE_ID;
    if (!priceId) {
      return NextResponse.json(
        { error: "Billing isn't configured (STRIPE_MONTHLY_PRICE_ID missing)" },
        { status: 500 }
      );
    }
    const quantity = 1;

    // Only this company's admin (or a super admin) can start its checkout.
    const auth = await requireCompanyAdmin(req, slug);
    if (!auth.ok) return auth.response;
    const supabase = auth.db;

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
