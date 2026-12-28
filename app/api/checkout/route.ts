import { SITE } from "@/lib/config";
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { lineItem } from "@/lib/sale";
import { admin } from "@/lib/server";
import { isPro, proLineItem } from "@/lib/pro";
import { getTier, userFrom } from "@/lib/server";
import { referrerOf } from "@/lib/referral";
import { findGift, validGift } from "@/lib/gift";

// plan "starter" = $20 (Modules 1–2). plan "full" = $97, or the $77 upgrade if they already own Starter.
export async function POST(req: Request) {
  const user = await userFrom(req);
  if (!user) return NextResponse.json({ error: "Create a free account first." }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const want = body?.plan === "starter" ? "starter" : body?.plan === "pro" ? "pro" : "full";

  const tier = await getTier(user);
  if (want === "pro") return proCheckout(req, user, tier, body);
  if (tier === "full" || (want === "starter" && tier === "starter")) return NextResponse.json({ url: "/learn" });

  // Which Stripe price to charge, and what the webhook should grant.
  const plan = want === "starter" ? "starter" : tier === "starter" ? "upgrade" : "full";
  const price = {
    starter: process.env.STRIPE_STARTER_PRICE_ID,
    upgrade: process.env.STRIPE_UPGRADE_PRICE_ID,
    full: process.env.STRIPE_PRICE_ID,
  }[plan]?.trim();
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  if (!key || !price) return NextResponse.json({ error: "Payments are not set up yet." }, { status: 500 });

  // Referral credit: only a real code that isn't the buyer's own.
  const ref = typeof body?.ref === "string" ? body.ref.toLowerCase() : "";
  const referrer = ref ? await referrerOf(ref).catch(() => null) : null;
  const refMeta: Record<string, string> = referrer && referrer.user_id !== user.id ? { ref } : {};

  const site = process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin;
  const stripe = new Stripe(key);
  if (!price.startsWith("price_")) {
    console.error(`checkout: the ${plan} price ID does not start with price_ (check Vercel env vars)`);
    return NextResponse.json({ error: "Checkout is misconfigured. Please try again shortly." }, { status: 500 });
  }
  // Redeeming a gift: apply its code automatically (full course or the Starter upgrade only).
  const giftCode = typeof body?.gift === "string" ? body.gift.toUpperCase() : "";
  const promo = plan !== "starter" && validGift(giftCode) ? await findGift(stripe, giftCode).catch(() => null) : null;
  try {
    const session = await stripe.checkout.sessions.create({
    ...(promo ? { discounts: [{ promotion_code: promo.id }] } : { allow_promotion_codes: true }),
    mode: "payment",
    line_items: [lineItem(plan, price)],
    client_reference_id: user.id, // the webhook uses this to unlock the right account
    metadata: { plan, ...refMeta },
    customer_email: user.email,
    success_url: `${site}/learn?enrolled=${plan}&sid={CHECKOUT_SESSION_ID}`,
    cancel_url: `${site}/learn`,
  });
    return NextResponse.json({ url: session.url });
  } catch (e) {
    // Shows in Vercel → Logs. Common causes: price from the other mode (live vs sandbox), or a typo in the price ID.
    console.error(`checkout (${plan}) failed:`, (e as Error).message);
    return NextResponse.json({ error: "Checkout couldn't start. Please try again in a minute." }, { status: 500 });
  }
}

// Pro: $197, or the difference for students who already own Starter or the full course.
async function proCheckout(req: Request, user: { id: string; email?: string }, tier: "free" | "starter" | "full", body: Record<string, unknown>) {
  if (tier === "full" && (await isPro(admin(), user.id))) return NextResponse.json({ url: "/learn" });
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  if (!key) return NextResponse.json({ error: "Payments are not set up yet." }, { status: 500 });
  const ref = typeof body?.ref === "string" ? body.ref.toLowerCase() : "";
  const referrer = ref ? await referrerOf(ref).catch(() => null) : null;
  const refMeta: Record<string, string> = referrer && referrer.user_id !== user.id ? { ref } : {};
  const site = process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin;
  try {
    const session = await new Stripe(key).checkout.sessions.create({
      allow_promotion_codes: true,
      mode: "payment",
      line_items: [proLineItem(tier)],
      client_reference_id: user.id,
      metadata: { plan: "pro", had: tier, ...refMeta },
      customer_email: user.email,
      success_url: `${site}/learn?enrolled=pro&sid={CHECKOUT_SESSION_ID}`,
      cancel_url: `${site}/learn`,
    });
    return NextResponse.json({ url: session.url });
  } catch (e) {
    console.error("checkout (pro) failed:", (e as Error).message);
    return NextResponse.json({ error: "Checkout couldn't start. Please try again in a minute." }, { status: 500 });
  }
}
