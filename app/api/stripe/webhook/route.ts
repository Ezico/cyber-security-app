import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { createClient } from "@supabase/supabase-js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-06-20",
});

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

/**
 * Re-reads the subscription from Stripe and copies its CURRENT state onto the
 * company. Using the live object (not the event payload) means events that
 * arrive late or out of order (e.g. "created: incomplete" landing after
 * "updated: active") can't leave a stale status behind.
 */
async function syncSubscription(subscriptionId: string) {
  const sub = await stripe.subscriptions.retrieve(subscriptionId, {
    expand: ["items.data.price.product"],
  });
  const item = sub.items.data[0];
  const price = item?.price;
  const product =
    price && typeof price.product === "object" ? (price.product as any) : null;

  // Newer Stripe API versions moved the billing period onto the item.
  const periodEnd: number | undefined =
    (sub as any).current_period_end ?? (item as any)?.current_period_end;

  const companyId = (sub.metadata as any)?.company as string | undefined;
  const customerId =
    typeof sub.customer === "string" ? sub.customer : sub.customer.id;

  const update = {
    stripe_customer_id: customerId,
    stripe_subscription_id: sub.id,
    subscription_status: sub.status,
    subscription_plan:
      price?.nickname ||
      product?.name ||
      (price?.recurring?.interval === "year" ? "yearly" : "monthly"),
    next_bill:
      periodEnd && !["canceled", "incomplete_expired"].includes(sub.status)
        ? new Date(periodEnd * 1000).toISOString()
        : null,
    // Only Stripe trials are synced; a trial date set by hand in the admin
    // panel is left alone when the subscription has no trial.
    ...(sub.trial_end
      ? { trial_ends_at: new Date(sub.trial_end * 1000).toISOString() }
      : {}),
  };

  // Prefer the company id stamped on the subscription at checkout; fall back
  // to the Stripe customer id.
  const query = supabase.from("companies").update(update);
  const { data, error } = await (companyId
    ? query.eq("id", companyId)
    : query.eq("stripe_customer_id", customerId)
  ).select("id");

  if (error) throw new Error(`Company update failed: ${error.message}`);
  if (!data?.length) {
    console.error("No company found for subscription", sub.id, customerId);
    return;
  }
  console.log(`✅ Subscription ${sub.id} synced: ${sub.status}`);
}

export async function POST(req: NextRequest) {
  const sig = req.headers.get("stripe-signature");

  if (!sig) {
    return NextResponse.json({ error: "No stripe signature" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    const body = await req.text();
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err: any) {
    console.error("❌ Webhook signature verification failed:", err.message);
    return NextResponse.json(
      { error: `Webhook Error: ${err.message}` },
      { status: 400 }
    );
  }

  try {
    switch (event.type) {
      // -------------------------------
      // 🧾 COMPANY SUBSCRIPTION EVENTS
      // -------------------------------
      case "customer.subscription.created":
      case "customer.subscription.updated":
      case "customer.subscription.paused":
      case "customer.subscription.resumed": {
        const subscription = event.data.object as Stripe.Subscription;
        await syncSubscription(subscription.id);
        break;
      }

      // First payment going through is what turns "incomplete" into "active".
      case "invoice.paid":
      case "invoice.payment_succeeded": {
        const invoice = event.data.object as any;
        const subId =
          invoice.subscription ??
          invoice.parent?.subscription_details?.subscription;
        if (subId) await syncSubscription(typeof subId === "string" ? subId : subId.id);
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;

        const { data: company, error: companyError } = await supabase
          .from("companies")
          .select("id")
          .eq("stripe_customer_id", subscription.customer as string)
          .single();

        if (companyError || !company) {
          console.error(
            "Company not found for subscription delete:",
            subscription.customer
          );
          break;
        }

        await supabase
          .from("companies")
          .update({
            subscription_status: "canceled",
            next_bill: null,
          })
          .eq("id", company.id);

        console.log(
          `⚠️ Subscription ${subscription.id} canceled for company ${company.id}`
        );
        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;

        const { data: company, error: companyError } = await supabase
          .from("companies")
          .select("id")
          .eq("stripe_customer_id", invoice.customer as string)
          .single();

        if (companyError || !company) {
          console.error(
            "Company not found for failed invoice:",
            invoice.customer
          );
          break;
        }

        await supabase
          .from("companies")
          .update({
            subscription_status: "past_due",
          })
          .eq("id", company.id);

        console.log(
          `🚨 Payment failed for company ${company.id}. Status set to past_due.`
        );
        break;
      }

      // -------------------------------
      // 💳 INDIVIDUAL ASSESSMENT PAYMENTS
      // -------------------------------
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;

        // Company subscription checkout finished
        if (session.mode === "subscription" && session.subscription) {
          await syncSubscription(
            typeof session.subscription === "string"
              ? session.subscription
              : session.subscription.id
          );
          break;
        }

        // Check if it's the one-time assessment payment
        if (
          session.mode === "payment" &&
          session.amount_total === 599 // $5.99
        ) {
          console.log("💰 One-time assessment payment received:", session.id);

          // Ensure table exists: assessment_access
          await supabase.from("assessment_access").insert({
            session_id: session.id,
            email: session.customer_email,
            paid: true,
            created_at: new Date().toISOString(),
          });

          console.log(
            `✅ Assessment access recorded for ${session.customer_email}`
          );
        }
        break;
      }

      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (err: any) {
    console.error("❌ Webhook handler error:", err.message);
    return NextResponse.json(
      { error: "Webhook handler failed" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}
