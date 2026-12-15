import { NextResponse } from "next/server";
import Stripe from "stripe";
import job from "@/lib/lessons/job";
import { userFrom } from "@/lib/server";
import { hasJob, JOB_FREE_PAGES, JOB_PRICE_CENTS } from "@/lib/job";
import { referrerOf } from "@/lib/referral";
import { SITE } from "@/lib/config";

export const dynamic = "force-dynamic";

// GET: the mini-course. Without access, lessons after the free preview come back as titles only.
export async function GET(req: Request) {
  const user = await userFrom(req);
  const sid = new URL(req.url).searchParams.get("sid");
  const access = user ? await hasJob(user, sid) : false;
  let n = 0;
  const ch = job.ch.map((c) => ({
    t: c.t,
    pg: c.pg.map((p) => (access || n++ < JOB_FREE_PAGES ? p : { t: p.t, b: "", q: { q: "", o: [], a: 0, w: "" } })),
  }));
  return NextResponse.json({ t: job.t, s: job.s, ch, access, signedIn: !!user });
}

// POST: start a $15 checkout for the signed-in person.
export async function POST(req: Request) {
  const user = await userFrom(req);
  if (!user) return NextResponse.json({ error: "Create a free account first." }, { status: 401 });
  if (await hasJob(user)) return NextResponse.json({ url: "/work" });
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  if (!key) return NextResponse.json({ error: "Payments are not set up yet." }, { status: 500 });
  const body = await req.json().catch(() => ({}));
  const ref = typeof body?.ref === "string" ? body.ref.toLowerCase() : "";
  const referrer = ref ? await referrerOf(ref).catch(() => null) : null;
  const refMeta: Record<string, string> = referrer && referrer.user_id !== user.id ? { ref } : {};
  const site = process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin;
  try {
    const session = await new Stripe(key).checkout.sessions.create({
      mode: "payment",
      allow_promotion_codes: true,
      line_items: [{ quantity: 1, price_data: { currency: "usd", unit_amount: JOB_PRICE_CENTS, product_data: { name: "AI for Your Job (mini-course)" } } }],
      client_reference_id: user.id,
      metadata: { plan: "job", ...refMeta },
      payment_intent_data: { metadata: { job_user: user.id, plan: "job" } },
      customer_email: user.email,
      success_url: `${site}/work?sid={CHECKOUT_SESSION_ID}`,
      cancel_url: `${site}/work`,
      custom_text: { submit: { message: `Full refund within ${SITE.refundDays} days, no questions asked. Policy: ${site}/refunds` } },
    });
    return NextResponse.json({ url: session.url });
  } catch (e) {
    console.error("job checkout failed:", (e as Error).message);
    return NextResponse.json({ error: "Checkout couldn't start. Please try again in a minute." }, { status: 500 });
  }
}
