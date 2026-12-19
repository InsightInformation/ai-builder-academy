import { NextResponse } from "next/server";
import Stripe from "stripe";
import { lineItem } from "@/lib/sale";

export const dynamic = "force-dynamic";

// One tap from an ad page straight to the full-course checkout. No account needed first:
// Stripe collects the email, and the webhook creates the account (or finds the existing one) and unlocks it.
export async function GET(req: Request) {
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  const price = process.env.STRIPE_PRICE_ID?.trim();
  const site = process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin;
  const from = new URL(req.url).searchParams.get("from") || "";
  const back = /^\/[a-z0-9-]{1,20}$/.test(from) ? from : "/free";
  if (!key || !price?.startsWith("price_")) return NextResponse.redirect(`${site}${back}?bn=config`, 303);
  try {
    const session = await new Stripe(key).checkout.sessions.create({
      mode: "payment",
      allow_promotion_codes: true,
      line_items: [lineItem("full", price)],
      metadata: { plan: "full", guest: "1" },
      success_url: `${site}/paid?plan=full&sid={CHECKOUT_SESSION_ID}`,
      cancel_url: `${site}${back}`,
      custom_text: { submit: { message: `30-day money-back guarantee, no questions asked. Policy: ${site}/refunds` } },
    });
    return NextResponse.redirect(session.url!, 303);
  } catch (e) {
    const err = e as Stripe.errors.StripeError;
    console.error("buy-now failed:", err.message);
    return NextResponse.redirect(`${site}${back}?bn=${encodeURIComponent((err.code || err.type || "error") + ":" + String(err.message || "").slice(0, 120))}`, 303);
  }
}
