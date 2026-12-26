// Regional pricing for the international test markets. The checkout re-checks the buyer's country
// (Vercel's IP country header), so the lower price only applies to people actually in these countries.
export const REGION: Record<string, string> = {
  PH: "the Philippines",
  MY: "Malaysia",
  ZA: "South Africa",
  KE: "Kenya",
};
export const REGIONAL = { cents: 2700, label: "$27" };

export const regionOf = (country: string | null | undefined) => (country && REGION[country.toUpperCase()] ? country.toUpperCase() : null);

export function regionalLineItem() {
  return {
    quantity: 1,
    price_data: {
      currency: "usd",
      unit_amount: REGIONAL.cents,
      product_data: { tax_code: "txcd_20060358", name: "AI Builder Academy: full course (regional price)" },
    },
  };
}
