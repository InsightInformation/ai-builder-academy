// New Year launch sale. The server checks the time on every checkout, so the price
// returns to normal at the deadline even if a page still shows the sale text.
export const SALE = {
  ends: Date.parse("2027-01-01T04:59:59Z"), // Dec 31, 2026, 11:59 PM Eastern
  endsLabel: "Dec 31",
  fullCents: 4700,
  upgradeCents: 2700, // $47 minus the $20 Starter already paid
  full: "$47",
  upgrade: "$27",
  name: "New Year launch",
};
export const saleActive = (now = Date.now()) => now < SALE.ends;

// Stripe line item for a plan: the sale price while it runs, else the normal Stripe price.
export function lineItem(plan: "starter" | "upgrade" | "full", priceId: string) {
  if (plan !== "starter" && saleActive()) {
    return {
      quantity: 1,
      price_data: {
        currency: "usd",
        unit_amount: plan === "full" ? SALE.fullCents : SALE.upgradeCents,
        product_data: { tax_code: "txcd_20060358", name: plan === "full" ? "AI Builder Academy: full course (New Year launch price)" : "AI Builder Academy: upgrade to the full course (New Year launch price)" },
      },
    };
  }
  return { price: priceId, quantity: 1 };
}
