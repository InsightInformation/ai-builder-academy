import { NextResponse } from "next/server";
import Stripe from "stripe";
import { SITE } from "@/lib/config";
import { admin, getTier } from "@/lib/server";
import { buyOk, type BuyPlan } from "@/lib/buy";

// GET /api/buy?u=<user id>&p=starter|full&s=<signature>: from a follow-up email straight to Stripe checkout.
export async function GET(req: Request) {
  const site = process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin;
  const q = new URL(req.url).searchParams;
  const uid = q.get("u") || "";
  const want = (q.get("p") === "full" ? "full" : "starter") as BuyPlan;
  const fallback = NextResponse.redirect(`${site}/learn?enroll=${want === "starter" ? "starter" : "1"}`);
  if (!/^[0-9a-f-]{36}$/.test(uid) || !buyOk(uid, want, q.get("s") || "")) return fallback;

  const { data } = await admin().auth.admin.getUserById(uid);
  const user = data?.user;
  if (!user?.email) return fallback;

  const tier = await getTier(user);
  if (tier === "full" || (want === "starter" && tier === "starter")) return NextResponse.redirect(`${site}/learn`);
  const plan = want === "starter" ? "starter" : tier === "starter" ? "upgrade" : "full";
  const price = { starter: process.env.STRIPE_STARTER_PRICE_ID, upgrade: process.env.STRIPE_UPGRADE_PRICE_ID, full: process.env.STRIPE_PRICE_ID }[plan]?.trim();
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  if (!key || !price?.startsWith("price_")) return fallback;

  try {
    const session = await new Stripe(key).checkout.sessions.create({
      allow_promotion_codes: true,
      mode: "payment",
      line_items: [{ price, quantity: 1 }],
      client_reference_id: user.id, // the webhook unlocks this account
      metadata: { plan, via: "email" },
      customer_email: user.email,
      success_url: `${site}/paid?plan=${plan}&sid={CHECKOUT_SESSION_ID}`,
      cancel_url: `${site}/free`,
      custom_text: { submit: { message: `Full refund within ${SITE.refundDays} days if you've completed less than ${SITE.refundMaxPct}% of the course. Policy: ${site}/refunds` } },
    });
    return NextResponse.redirect(session.url!, 303);
  } catch (e) {
    console.error(`buy link (${plan}) failed:`, (e as Error).message);
    return fallback;
  }
}
