import { NextResponse } from "next/server";
import Stripe from "stripe";
import { referrerOf } from "@/lib/referral";

// Buy the full course as a gift. No account needed; the gift code is emailed to the buyer after payment.
export async function POST(req: Request) {
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  const price = process.env.STRIPE_PRICE_ID?.trim();
  if (!key || !price?.startsWith("price_")) return NextResponse.json({ error: "Gifts aren't available yet." }, { status: 500 });
  const body = await req.json().catch(() => ({}));
  const ref = typeof body?.ref === "string" ? body.ref.toLowerCase() : "";
  const refMeta: Record<string, string> = ref && (await referrerOf(ref).catch(() => null)) ? { ref } : {};
  const site = process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin;
  try {
    const session = await new Stripe(key).checkout.sessions.create({
      mode: "payment",
      line_items: [{ price, quantity: 1 }],
      metadata: { plan: "gift", ...refMeta },
      success_url: `${site}/gift?sent=1`,
      cancel_url: `${site}/gift`,
    });
    return NextResponse.json({ url: session.url });
  } catch (e) {
    console.error("gift checkout failed:", (e as Error).message);
    return NextResponse.json({ error: "Checkout couldn't start. Please try again in a minute." }, { status: 500 });
  }
}
