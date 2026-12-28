// Fire ad conversion events from the browser. Safe no-ops when tracking isn't configured.
type W = Window & { fbq?: (...a: unknown[]) => void; gtag?: (...a: unknown[]) => void };
// Public IDs (they appear in the page source anyway); env vars override them.
const LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_PURCHASE_LABEL || "AW-18633734244/h-lrCMyY_8sdEOTwoLVF";
const SIGNUP_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_SIGNUP_LABEL || "AW-18633734244/X6nYCJiAjc0dEOTwoLVF";
const VALUE: Record<string, number> = { starter: 20, upgrade: 77, full: 97, pro: 197 };

export function trackSignup() {
  const w = window as W;
  try { w.fbq?.("track", "CompleteRegistration"); w.gtag?.("event", "sign_up"); if (SIGNUP_LABEL) w.gtag?.("event", "conversion", { send_to: SIGNUP_LABEL }); } catch {}
}
export function trackCheckout(plan: string) {
  const w = window as W;
  try { w.fbq?.("track", "InitiateCheckout", { value: VALUE[plan] ?? 0, currency: "USD" }); w.gtag?.("event", "begin_checkout", { value: VALUE[plan] ?? 0, currency: "USD" }); } catch {}
}
// sid = Stripe checkout session id: used as the transaction id so a reload never counts a sale twice.
export function trackPurchase(plan: string, sid?: string | null, email?: string | null) {
  const w = window as W;
  const value = VALUE[plan] ?? 0;
  const tid = sid && /^cs_[A-Za-z0-9_]+$/.test(sid) ? sid : "";
  try {
    if (tid) {
      const seen = JSON.parse(localStorage.getItem("aiba_tx") || "[]") as string[];
      if (seen.includes(tid)) return;
      localStorage.setItem("aiba_tx", JSON.stringify([...seen, tid].slice(-20)));
    }
  } catch {}
  try {
    w.fbq?.("track", "Purchase", { value, currency: "USD", content_name: `AI Builder Academy ${plan}` }, tid ? { eventID: tid } : undefined);
    if (email) w.gtag?.("set", "user_data", { email }); // enhanced conversions: gtag hashes it before sending
    if (LABEL) w.gtag?.("event", "conversion", { send_to: LABEL, value, currency: "USD", transaction_id: tid });
  } catch {}
}
