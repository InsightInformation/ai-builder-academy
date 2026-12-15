import "server-only";
import Stripe from "stripe";
import type { User } from "@supabase/supabase-js";
import { getTier } from "@/lib/server";

export const JOB_PRICE_CENTS = 1500;
export const JOB_PRICE = "$15";
export const JOB_FREE_PAGES = 2; // first two lessons are a free preview

// Access to the "AI for Your Job" mini-course: full-course owners get it free; otherwise a paid,
// unrefunded $15 purchase in Stripe (tagged with the buyer's user id). No database table needed.
export async function hasJob(user: User, sid?: string | null): Promise<boolean> {
  if ((await getTier(user)) === "full") return true;
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  if (!key) return false;
  const stripe = new Stripe(key);
  try {
    // Just back from checkout: the search index can lag a minute, so check that session directly.
    if (sid && /^cs_[A-Za-z0-9_]+$/.test(sid)) {
      const s = await stripe.checkout.sessions.retrieve(sid);
      if (s.metadata?.plan === "job" && s.client_reference_id === user.id && s.payment_status !== "unpaid") return true;
    }
    const res = await stripe.paymentIntents.search({ query: `metadata['job_user']:'${user.id}' AND status:'succeeded'`, limit: 10 });
    for (const pi of res.data) {
      const ch = typeof pi.latest_charge === "string" ? await stripe.charges.retrieve(pi.latest_charge) : pi.latest_charge;
      if (ch && !ch.refunded) return true;
    }
  } catch (e) {
    console.error("job access check failed:", (e as Error).message);
  }
  return false;
}
