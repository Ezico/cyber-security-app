import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2022-11-15",
});

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const session_id = searchParams.get("session_id");

  if (!session_id) {
    return NextResponse.json({ valid: false });
  }

  const session = await stripe.checkout.sessions.retrieve(session_id);

  return NextResponse.json({
    valid: session.payment_status === "paid",
  });
}
