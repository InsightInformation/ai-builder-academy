import { NextResponse } from "next/server";
import Stripe from "stripe";
import { admin } from "@/lib/server";

// Stripe calls this after a payment. Only a verified webhook can unlock the course.
export async function POST(req: Request) {
  const key = process.env.STRIPE_SECRET_KEY;
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!key || !secret) return NextResponse.json({ error: "Not configured" }, { status: 500 });

  const stripe = new Stripe(key);
  const raw = await req.text();
  const sig = req.headers.get("stripe-signature") || "";
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(raw, sig, secret);
  } catch {
    return NextResponse.json({ error: "Bad signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const s = event.data.object as Stripe.Checkout.Session;
    if (s.client_reference_id && s.payment_status === "paid") {
      await admin().from("enrollments").upsert({ user_id: s.client_reference_id, paid: true, stripe_session_id: s.id });
    }
  }
  return NextResponse.json({ received: true });
}
