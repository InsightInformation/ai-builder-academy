import "server-only";
import { createHash } from "crypto";
import Stripe from "stripe";

export const GIFT_COUPON = "aiba-gift-full";
// Same session always gives the same code, so a retried webhook can't create a second one.
export const giftCodeFor = (sessionId: string) => `GIFT-${createHash("sha256").update(sessionId).digest("hex").slice(0, 10).toUpperCase()}`;
export const validGift = (c: unknown): c is string => typeof c === "string" && /^GIFT-[A-Z0-9]{10}$/.test(c);

// A 100%-off coupon that only works on the full course and the Starter upgrade.
async function ensureCoupon(stripe: Stripe) {
  try {
    return await stripe.coupons.retrieve(GIFT_COUPON);
  } catch {
    const ids = [process.env.STRIPE_PRICE_ID, process.env.STRIPE_UPGRADE_PRICE_ID].map((p) => p?.trim()).filter(Boolean) as string[];
    const products = await Promise.all(ids.map(async (p) => {
      const pr = await stripe.prices.retrieve(p);
      return typeof pr.product === "string" ? pr.product : pr.product.id;
    }));
    return stripe.coupons.create({ id: GIFT_COUPON, name: "AI Builder Academy gift", percent_off: 100, duration: "once", applies_to: { products } });
  }
}

// Creates the one-use gift code for a paid gift session. Returns { code, created } (created=false on a retry).
export async function issueGift(stripe: Stripe, s: Stripe.Checkout.Session) {
  const code = giftCodeFor(s.id);
  const existing = await stripe.promotionCodes.list({ code, limit: 1 });
  if (existing.data[0]) return { code, created: false };
  await ensureCoupon(stripe);
  const promo = await stripe.promotionCodes.create({ promotion: { type: "coupon", coupon: GIFT_COUPON }, code, max_redemptions: 1, metadata: { gift_session: s.id } });
  const pi = typeof s.payment_intent === "string" ? s.payment_intent : s.payment_intent?.id;
  if (pi) await stripe.paymentIntents.update(pi, { metadata: { gift_promo: promo.id, gift_code: code } }).catch(() => {});
  return { code, created: true };
}

export async function findGift(stripe: Stripe, code: string) {
  if (!validGift(code)) return null;
  const { data } = await stripe.promotionCodes.list({ code, active: true, limit: 1 });
  const p = data[0];
  if (!p || (p.max_redemptions != null && p.times_redeemed >= p.max_redemptions)) return null;
  return p;
}
