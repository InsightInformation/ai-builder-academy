import { NextResponse } from "next/server";
import Stripe from "stripe";
import { lineItem } from "@/lib/sale";
import { proLineItem } from "@/lib/pro";
import { regionOf, regionalLineItem } from "@/lib/region";

export const dynamic = "force-dynamic";

// One tap from an ad page straight to the full-course checkout. No account needed first:
// Stripe collects the email, and the webhook creates the account (or finds the existing one) and unlocks it.
export async function GET(req: Request) {
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  const price = process.env.STRIPE_PRICE_ID?.trim();
  const site = process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin;
  const from = new URL(req.url).searchParams.get("from") || "";
  const pro = new URL(req.url).searchParams.get("plan") === "pro";
  const region = !pro && new URL(req.url).searchParams.get("r") === "1" ? regionOf(req.headers.get("x-vercel-ip-country")) : null;
  const back = /^\/[a-z0-9-]{1,20}$/.test(from) ? from : "/free";
  // Which link the buyer came from (page path or an email tag like "email-perk"), so each sale can be traced.
  const src = /^[a-z0-9/-]{1,40}$/.test(from) ? from : "none";
  if (!key || !price?.startsWith("price_")) return NextResponse.redirect(`${site}${back}?bn=config`, 303);
  try {
    const stripe = new Stripe(key);
    const base = {
      mode: "payment" as const,
      allow_promotion_codes: true,
      line_items: [pro ? proLineItem("free") : region ? regionalLineItem() : lineItem("full", price)],
      metadata: { plan: pro ? "pro" : "full", guest: "1", from: src, ...(region ? { region } : {}) },
      success_url: `${site}/paid?plan=${pro ? "pro" : "full"}&sid={CHECKOUT_SESSION_ID}`,
      cancel_url: `${site}${back}`,
    };
    // Abandoned guest checkouts expire after 3 hours and keep a recovery link, so the daily cron can send one reminder.
    // If Stripe (Managed Payments) refuses these options, fall back to the plain session so buying never breaks.
    let session: Stripe.Checkout.Session;
    try {
      session = await stripe.checkout.sessions.create({ ...base, expires_at: Math.floor(Date.now() / 1000) + 3 * 3600, after_expiration: { recovery: { enabled: true } } });
    } catch (e) {
      console.error("buy-now recovery options refused, using plain session:", (e as Error).message);
      session = await stripe.checkout.sessions.create(base);
    }
    return NextResponse.redirect(session.url!, 303);
  } catch (e) {
    const err = e as Stripe.errors.StripeError;
    console.error("buy-now failed:", err.message);
    return NextResponse.redirect(`${site}${back}?bn=${encodeURIComponent(err.code || "error")}`, 303);
  }
}
