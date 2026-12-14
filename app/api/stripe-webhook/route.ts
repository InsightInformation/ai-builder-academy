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
      const plan = s.metadata?.plan ?? "full";
      const uid = s.client_reference_id;
      let error;
      if (plan === "starter") {
        // Never downgrade someone who already has full access.
        const { data: cur } = await db.from("enrollments").select("paid").eq("user_id", uid).maybeSingle();
        if (cur?.paid) return NextResponse.json({ received: true });
        ({ error } = await db.from("enrollments").upsert({ user_id: uid, paid: false, tier: "starter", stripe_session_id: s.id }));
      } else {
        ({ error } = await db.from("enrollments").upsert({ user_id: uid, paid: true, tier: "full", stripe_session_id: s.id }));
      }
      if (error) return NextResponse.json({ error: "Could not save enrollment" }, { status: 500 }); // Stripe retries
      await recordReferral(db, s);
    }
  }

  // A full refund removes that purchase's access (14-day guarantee). Partial refunds keep access.
  if (event.type === "charge.refunded") {
    const charge = event.data.object as Stripe.Charge;
    const pi = typeof charge.payment_intent === "string" ? charge.payment_intent : charge.payment_intent?.id;
    if (pi && charge.refunded) {
      const { data } = await stripe.checkout.sessions.list({ payment_intent: pi, limit: 1 });
      const userId = data[0]?.client_reference_id;
      if (data[0]?.id) await db.from("referrals").update({ status: "refunded" }).eq("session_id", data[0].id).eq("status", "pending");
      const plan = data[0]?.metadata?.plan ?? "full";
      // Refunding the $77 upgrade puts them back on Starter; refunding $20 or $97 removes paid access.
      if (userId && plan === "starter") {
        // Only matters if they never upgraded; refunding the $20 shouldn't remove an upgrade they still own.
        await db.from("enrollments").update({ tier: null }).eq("user_id", userId).eq("paid", false);
      } else if (userId) {
        await db.from("enrollments").update({ paid: false, tier: plan === "upgrade" ? "starter" : null }).eq("user_id", userId);
      }
    }
  }

  return NextResponse.json({ received: true });
}

// Credits the person whose referral link led to this purchase. Never blocks the unlock.
async function recordReferral(db: ReturnType<typeof admin>, s: Stripe.Checkout.Session) {
  const code = s.metadata?.ref;
  if (!code) return;
  try {
    const { data: r } = await db.from("referrers").select("user_id,rate").eq("code", code).maybeSingle();
    if (!r || r.user_id === s.client_reference_id) return;
    const amount = Math.max(0, (s.amount_total ?? 0) - (s.total_details?.amount_tax ?? 0));
    if (!amount) return;
    await db.from("referrals").upsert(
      { session_id: s.id, referrer: r.user_id, buyer_email: s.customer_details?.email ?? s.customer_email ?? null, plan: s.metadata?.plan ?? null, amount_cents: amount, commission_cents: Math.round((amount * r.rate) / 100) },
      { onConflict: "session_id", ignoreDuplicates: true },
    );
  } catch (e) {
    console.error("referral not recorded:", (e as Error).message);
  }
}
