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
      case "customer.subscription.updated": {
        const subscription = event.data.object as Stripe.Subscription;

        const { data: company, error: companyError } = await supabase
          .from("companies")
          .select("id")
          .eq("stripe_customer_id", subscription.customer as string)
          .single();

        if (companyError || !company) {
          console.error(
            "Company not found for subscription:",
            subscription.customer
          );
          break;
        }

        await supabase
          .from("companies")
          .update({
            stripe_subscription_id: subscription.id,
            subscription_status: subscription.status,
            subscription_plan:
              subscription.items.data[0]?.price.nickname || "monthly",
            next_bill: subscription.current_period_end
              ? new Date(subscription.current_period_end * 1000).toISOString()
              : null,
          })
          .eq("id", company.id);

        console.log(
          `✅ Subscription ${subscription.id} synced for company ${company.id}`
        );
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
