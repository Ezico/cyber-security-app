import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2022-11-15",
});

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const session_id = searchParams.get("session_id");

  if (!session_id) {
    return NextResponse.json({ valid: false, error: "No session ID provided" });
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(session_id);

    return NextResponse.json({
      valid: session.payment_status === "paid",
    });
  } catch (error) {
    console.error("Error retrieving Stripe session:", error);

    // Handle different types of Stripe errors
    if (error instanceof Stripe.errors.StripeInvalidRequestError) {
      return NextResponse.json({
        valid: false,
        error:
          "Invalid payment session. Please try purchasing the assessment again.",
      });
    }

    return NextResponse.json({
      valid: false,
      error: "Unable to verify payment. Please try again.",
    });
  }
}
