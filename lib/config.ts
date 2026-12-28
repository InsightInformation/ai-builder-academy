import { SALE, saleActive } from "@/lib/sale";
// Edit these in one place. Keep the price in sync with your Stripe price.
export const SITE = {
  name: "AI Builder Academy",
  contactEmail: "hello@aibuilderacademy.app", // forwards privately to the owner
  foundingPrice: saleActive() ? SALE.full : "$97", // New Year launch sale until Dec 31 (lib/sale.ts)
  normalPrice: "$97",
  regularPrice: "$297",
  foundingSeats: 100,
  // Postal address shown in marketing-email footers (CAN-SPAM). Set to the PO box / virtual mailbox once it exists.
  mailingAddress: process.env.NEXT_PUBLIC_MAILING_ADDRESS || "",
  starterPrice: "$20", // Modules 1–2. Keep in sync with STRIPE_STARTER_PRICE_ID
  upgradePrice: saleActive() ? SALE.upgrade : "$77", // Starter → full academy. Keep in sync with STRIPE_UPGRADE_PRICE_ID
  communityUrl: "", // e.g. a Discord invite link; leave empty to hide
  passPct: 80, // unit test pass mark
  retakeMinutes: 5, // wait after a failed unit test
  refundDays: 30,
  refundMaxPct: 101, // no progress limit: 30-day money-back guarantee, no questions asked (from Dec 19, 2026)
  refundShort: "Learn it or your money back: 30-day guarantee, no questions asked",
  legalName: "AI Builder Academy", // trade name; no LLC yet
  state: "Florida", // governing law
  updated: "December 19, 2026",
  // School pricing (published on /schools). Keep in sync with that page.
  schoolSeat: 39, // dollars per student
  schoolSeatBulk: 29, // per student at schoolBulkAt or more
  schoolBulkAt: 100,
  schoolMinSeats: 10,
};
