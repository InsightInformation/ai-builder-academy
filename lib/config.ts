// Edit these in one place. Keep the price in sync with your Stripe price.
export const SITE = {
  name: "AI Builder Academy",
  contactEmail: "hello@aibuilderacademy.app", // forwards privately to the owner
  foundingPrice: "$97",
  regularPrice: "$297",
  foundingSeats: 100,
  // Postal address shown in marketing-email footers (CAN-SPAM). Set to the PO box / virtual mailbox once it exists.
  mailingAddress: process.env.NEXT_PUBLIC_MAILING_ADDRESS || "",
  starterPrice: "$20", // Modules 1–2. Keep in sync with STRIPE_STARTER_PRICE_ID
  upgradePrice: "$77", // Starter → full academy. Keep in sync with STRIPE_UPGRADE_PRICE_ID
  communityUrl: "", // e.g. a Discord invite link; leave empty to hide
  passPct: 80, // unit test pass mark
  retakeMinutes: 5, // wait after a failed unit test
  refundDays: 14,
  refundMaxPct: 25, // refunds only if less than this % of the course is complete
  refundShort: "14-day refund if under 25% complete",
  legalName: "AI Builder Academy", // trade name; no LLC yet
  state: "Florida", // governing law
  updated: "December 14, 2026",
  // School pricing (published on /schools). Keep in sync with that page.
  schoolSeat: 39, // dollars per student
  schoolSeatBulk: 29, // per student at schoolBulkAt or more
  schoolBulkAt: 100,
  schoolMinSeats: 10,
};
