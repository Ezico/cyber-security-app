// app/api/stripe/portal/route.ts
import { NextResponse, type NextRequest } from "next/server";
import { stripe } from "@/utils/stripe";
import { requireCompanyAdmin } from "@/utils/requireCompanyAdmin";

export async function POST(req: NextRequest) {
  try {
    const { cancelUrl, slug } = await req.json();

    // Only this company's own admin can open its billing portal.
    const auth = await requireCompanyAdmin(req, slug);
    if (!auth.ok) return auth.response;

    const { data: company } = await auth.db
      .from("companies")
      .select("stripe_customer_id")
      .eq("id", auth.company.id)
      .single();

    if (!company?.stripe_customer_id) {
      return NextResponse.json(
        { error: "No Stripe customer found" },
        { status: 404 }
      );
    }

    // Only send people back to this site.
    const origin = req.nextUrl.origin;
    const returnUrl =
      typeof cancelUrl === "string" && cancelUrl.startsWith(origin + "/")
        ? cancelUrl
        : `${origin}/dashboard/${auth.company.slug}/billing`;

    const portalSession = await stripe.billingPortal.sessions.create({
      customer: company.stripe_customer_id,
      return_url: returnUrl,
    });

    return NextResponse.json({ url: portalSession.url });
  } catch (err: any) {
    console.error("Portal error:", err);
    return NextResponse.json({ error: "Couldn't open the billing portal" }, { status: 500 });
  }
}
