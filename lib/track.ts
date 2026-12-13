// Fire ad conversion events from the browser. Safe no-ops when tracking isn't configured.
type W = Window & { fbq?: (...a: unknown[]) => void; gtag?: (...a: unknown[]) => void };
const LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_PURCHASE_LABEL || ""; // e.g. AW-123/AbC-dEf
const VALUE: Record<string, number> = { starter: 20, upgrade: 77, full: 97 };

export function trackSignup() {
  const w = window as W;
  try { w.fbq?.("track", "CompleteRegistration"); w.gtag?.("event", "sign_up"); } catch {}
}
export function trackCheckout(plan: string) {
  const w = window as W;
  try { w.fbq?.("track", "InitiateCheckout", { value: VALUE[plan] ?? 0, currency: "USD" }); w.gtag?.("event", "begin_checkout", { value: VALUE[plan] ?? 0, currency: "USD" }); } catch {}
}
export function trackPurchase(plan: string) {
  const w = window as W;
  const value = VALUE[plan] ?? 0;
  try {
    w.fbq?.("track", "Purchase", { value, currency: "USD", content_name: `AI Builder Academy ${plan}` });
    if (LABEL) w.gtag?.("event", "conversion", { send_to: LABEL, value, currency: "USD" });
    w.gtag?.("event", "purchase", { value, currency: "USD" });
  } catch {}
}
