import { findUser } from "@/lib/support";
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { Resend } from "resend";
import { admin } from "@/lib/server";
import { findGift, issueGift } from "@/lib/gift";
import { fulfillSchoolInvoice } from "@/lib/schoolcode";
import { SITE } from "@/lib/config";
import { BONUS_AFTER, BONUS_RATE } from "@/lib/referral";

// Stripe calls this after payment events. Only a verified webhook can unlock (or re-lock) the course.
// Events to send from Stripe: checkout.session.completed, checkout.session.async_payment_succeeded, charge.refunded, invoice.paid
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
    // Gift purchase: create a one-use code for the full course and email it to the buyer.
    if (s.metadata?.plan === "gift") {
      if (s.payment_status !== "paid") return NextResponse.json({ received: true });
      try {
        const { code, created } = await issueGift(stripe, s);
        if (created) await emailGift(s, code);
        await recordReferral(db, s);
      } catch (e) {
        console.error("gift not issued:", (e as Error).message);
        return NextResponse.json({ error: "Could not issue gift" }, { status: 500 }); // Stripe retries
      }
      return NextResponse.json({ received: true });
    }
    // $15 mini-course: access is read from Stripe itself (lib/job.ts). Never touch course enrollment.
    if (s.metadata?.plan === "job") {
      if (s.payment_status === "paid") await recordReferral(db, s);
      return NextResponse.json({ received: true });
    }
    // Guest "Buy now" checkout: no account yet. Find the account for the email they paid with, or create it,
    // so signing in later with that email opens the full course.
    if (!s.client_reference_id && s.metadata?.guest === "1" && (s.payment_status === "paid" || s.payment_status === "no_payment_required")) {
      const email = (s.customer_details?.email ?? s.customer_email ?? "").toLowerCase().trim();
      if (!email) return NextResponse.json({ error: "No email on guest checkout" }, { status: 500 });
      let uid = (await findUser(email))?.id;
      if (!uid) {
        const { data, error: ce } = await db.auth.admin.createUser({ email, email_confirm: true });
        if (ce || !data.user) { console.error("guest account not created:", ce?.message); return NextResponse.json({ error: "Could not create account" }, { status: 500 }); }
        uid = data.user.id;
      }
      const { error: ee } = await db.from("enrollments").upsert({ user_id: uid, paid: true, tier: "full", stripe_session_id: s.id });
      if (ee) return NextResponse.json({ error: "Could not save enrollment" }, { status: 500 });
      await recordReferral(db, s);
      return NextResponse.json({ received: true });
    }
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

  // A school paid its invoice: create the class code and email it to the teacher.
  if (event.type === "invoice.paid") {
    const inv = event.data.object as Stripe.Invoice;
    if (inv.metadata?.kind === "school" && inv.id) {
      try { await fulfillSchoolInvoice(inv.id); } catch (e) {
        console.error("school invoice not fulfilled:", (e as Error).message);
        return NextResponse.json({ error: "Could not create class code" }, { status: 500 }); // Stripe retries
      }
    }
  }

  // A full refund removes that purchase's access (14-day guarantee). Partial refunds keep access.
  if (event.type === "charge.refunded") {
    const charge = event.data.object as Stripe.Charge;
    const pi = typeof charge.payment_intent === "string" ? charge.payment_intent : charge.payment_intent?.id;
    if (pi && charge.refunded) {
      const { data } = await stripe.checkout.sessions.list({ payment_intent: pi, limit: 1 });
      // A refunded gift: switch its code off so it can't be redeemed.
      if (data[0]?.metadata?.plan === "gift") {
        const piObj = await stripe.paymentIntents.retrieve(pi).catch(() => null);
        const promo = piObj?.metadata?.gift_code ? await findGift(stripe, piObj.metadata.gift_code) : null;
        if (promo) await stripe.promotionCodes.update(promo.id, { active: false });
      }
      if (data[0]?.id) await db.from("referrals").update({ status: "refunded" }).eq("session_id", data[0].id).eq("status", "pending");
      if (data[0]?.metadata?.plan === "job") return NextResponse.json({ received: true }); // mini-course: Stripe is the record
      // Guest "Buy now" purchases have no client_reference_id: the enrollment row is keyed by this session.
      const guestRow = !data[0]?.client_reference_id && data[0]?.id ? (await db.from("enrollments").select("user_id").eq("stripe_session_id", data[0].id).maybeSingle()).data : null;
      const userId = data[0]?.client_reference_id ?? guestRow?.user_id;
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
    // Bonus: after BONUS_AFTER unrefunded sales, every later sale earns at least BONUS_RATE.
    const { count } = await db.from("referrals").select("session_id", { count: "exact", head: true }).eq("referrer", r.user_id).neq("status", "refunded");
    const rate = (count ?? 0) >= BONUS_AFTER ? Math.max(r.rate, BONUS_RATE) : r.rate;
    await db.from("referrals").upsert(
      { session_id: s.id, referrer: r.user_id, buyer_email: s.customer_details?.email ?? s.customer_email ?? null, plan: s.metadata?.plan ?? null, amount_cents: amount, commission_cents: Math.round((amount * rate) / 100) },
      { onConflict: "session_id", ignoreDuplicates: true },
    );
  } catch (e) {
    console.error("referral not recorded:", (e as Error).message);
  }
}

async function emailGift(s: Stripe.Checkout.Session, code: string) {
  const to = s.customer_details?.email;
  if (!to || !process.env.RESEND_API_KEY) return;
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://www.aibuilderacademy.app";
  const link = `${site}/learn?enroll=1&gift=${code}`;
  const text = `Thank you for giving AI Builder Academy.\n\nGift code: ${code}\n\nForward this email, or share this link with the person you're giving it to:\n${link}\n\nThey create a free account and the full course unlocks at no charge. The code works once and never expires.\n\nRefunds: within ${SITE.refundDays} days if the code hasn't been used. Just reply to this email.\n\n— AI Builder Academy`;
  const html = `<div style="font:15px/1.6 -apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#0c0d10;max-width:560px"><p>Thank you for giving AI Builder Academy.</p><div style="border:1px solid #e3e5e8;border-radius:14px;padding:22px;text-align:center;margin:18px 0"><div style="font-size:13px;color:#5d6672;letter-spacing:.05em">GIFT CODE</div><div style="font:600 26px ui-monospace,Menlo,monospace;letter-spacing:.06em;margin:6px 0 14px">${code}</div><a href="${link}" style="display:inline-block;background:#0c0d10;color:#fff;padding:12px 18px;border-radius:8px;text-decoration:none;font-weight:600">Redeem the gift</a></div><p>Forward this email or share the button link with the person you're giving it to. They create a free account and the full course unlocks at no charge. The code works once and never expires.</p><p style="font-size:13px;color:#5d6672">Refunds: within ${SITE.refundDays} days if the code hasn't been used. Just reply to this email.</p><p>— AI Builder Academy</p></div>`;
  await new Resend(process.env.RESEND_API_KEY).emails.send({ from: `${SITE.name} <noreply@aibuilderacademy.app>`, replyTo: SITE.contactEmail, to, subject: "Your AI Builder Academy gift code", text, html });
}
