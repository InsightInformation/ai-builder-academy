import { NextResponse } from "next/server";
import Stripe from "stripe";
import { SITE } from "@/lib/config";
import { admin, getTier } from "@/lib/server";

// GET /api/upsell?sid=<paid Starter checkout session>: one click from the "Payment received" page
// to the $77 upgrade, for the same account. Only works for a paid Starter session.
export async function GET(req: Request) {
  const site = process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin;
  const sid = new URL(req.url).searchParams.get("sid") || "";
  const back = NextResponse.redirect(`${site}/learn?enroll=1`);
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  const price = process.env.STRIPE_UPGRADE_PRICE_ID?.trim();
  if (!/^cs_[A-Za-z0-9_]+$/.test(sid) || !key || !price?.startsWith("price_")) return back;
  const stripe = new Stripe(key);
  try {
    const s = await stripe.checkout.sessions.retrieve(sid);
    const uid = s.client_reference_id;
    if (s.payment_status !== "paid" || s.metadata?.plan !== "starter" || !uid) return back;
    const { data } = await admin().auth.admin.getUserById(uid);
    const user = data?.user;
    if (!user?.email) return back;
    if ((await getTier(user)) === "full") return NextResponse.redirect(`${site}/learn`);
    const up = await stripe.checkout.sessions.create({
      mode: "payment",
      allow_promotion_codes: true,
      line_items: [{ price, quantity: 1 }],
      client_reference_id: uid,
      metadata: { plan: "upgrade", via: "upsell" },
      customer_email: user.email,
      success_url: `${site}/paid?plan=upgrade&sid={CHECKOUT_SESSION_ID}`,
      cancel_url: `${site}/paid?plan=starter&sid=${sid}`,
      custom_text: { submit: { message: `Full refund within ${SITE.refundDays} days if you've completed less than ${SITE.refundMaxPct}% of the course. Policy: ${site}/refunds` } },
    });
    return NextResponse.redirect(up.url!, 303);
  } catch (e) {
    console.error("upsell failed:", (e as Error).message);
    return back;
  }
}
