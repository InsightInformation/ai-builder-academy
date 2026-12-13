import { NextResponse } from "next/server";
import Stripe from "stripe";
import { admin } from "@/lib/server";

// Stripe calls this after payment events. Only a verified webhook can unlock (or re-lock) the course.
// Events to send from Stripe: checkout.session.completed, checkout.session.async_payment_succeeded, charge.refunded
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

  const db = admin();

  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const s = event.data.object as Stripe.Checkout.Session;
    // "no_payment_required" = a 100%-off promotion code, which should still unlock the course.
    if (s.client_reference_id && (s.payment_status === "paid" || s.payment_status === "no_payment_required")) {
      const { error } = await db.from("enrollments").upsert({ user_id: s.client_reference_id, paid: true, stripe_session_id: s.id });
      if (error) return NextResponse.json({ error: "Could not save enrollment" }, { status: 500 }); // Stripe retries
    }
  }

  // A full refund removes access (14-day guarantee). Partial refunds keep access.
  if (event.type === "charge.refunded") {
    const charge = event.data.object as Stripe.Charge;
    const pi = typeof charge.payment_intent === "string" ? charge.payment_intent : charge.payment_intent?.id;
    if (pi && charge.refunded) {
      const { data } = await stripe.checkout.sessions.list({ payment_intent: pi, limit: 1 });
      const userId = data[0]?.client_reference_id;
      if (userId) await db.from("enrollments").update({ paid: false }).eq("user_id", userId);
    }
  }

  return NextResponse.json({ received: true });
}
