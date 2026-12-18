import { createHmac, timingSafeEqual } from "crypto";

// Signed one-click buy links for follow-up emails: the person goes straight to Stripe, no sign-in step.
// The signature ties the link to one account and one plan, so it can't be edited to unlock someone else.
export type BuyPlan = "starter" | "full";
export const buySig = (uid: string, plan: BuyPlan) =>
  createHmac("sha256", "aiba-buy").update(`${uid}.${plan}.${process.env.SUPABASE_SERVICE_ROLE_KEY || ""}`).digest("hex").slice(0, 32);

export function buyOk(uid: string, plan: BuyPlan, sig: string) {
  const want = Buffer.from(buySig(uid, plan));
  const got = Buffer.from(sig || "");
  return got.length === want.length && timingSafeEqual(got, want);
}

export const buyPath = (uid: string, plan: BuyPlan) => `/api/buy?u=${uid}&p=${plan}&s=${buySig(uid, plan)}`;
