import { SALE, saleActive } from "./sale";

// AI Builder Academy Pro: the full course plus the business playbooks, business kit and starter apps.
// Pro is stored as rows in custom_lessons (one per Pro lesson key), so no database change is needed:
// the rows unlock the Pro lessons in the "Made for you" section, and their presence marks a Pro student.
export const PRO = {
  cents: 19700,
  price: "$197",
  name: "AI Builder Academy Pro",
  appsBy: "Jan 9",
};

// Lesson keys in lib/custom.ts that come with Pro. The first one marks a Pro student.
export const PRO_KEYS = ["pro-start", "pro-clients", "pro-product", "pro-digital", "pro-kit", "pro-apps"];

const fullCents = () => (saleActive() ? SALE.fullCents : 9700);

// What an upgrade to Pro costs: Pro minus what the full course or Starter costs today.
export const proUpgradeCents = (from: "full" | "starter" | "free") =>
  from === "full" ? PRO.cents - fullCents() : from === "starter" ? PRO.cents - 2000 : PRO.cents;
export const dollars = (cents: number) => `$${Math.round(cents / 100)}`;

export function proLineItem(from: "full" | "starter" | "free") {
  return {
    quantity: 1,
    price_data: {
      currency: "usd",
      unit_amount: proUpgradeCents(from),
      product_data: {
        tax_code: "txcd_20060358",
        name: from === "free" ? PRO.name : `${PRO.name}: upgrade`,
      },
    },
  };
}

type Db = { from: (t: string) => any }; // eslint-disable-line @typescript-eslint/no-explicit-any

export async function grantPro(db: Db, uid: string) {
  const rows = PRO_KEYS.map((lesson) => ({ user_id: uid, lesson }));
  return db.from("custom_lessons").upsert(rows, { onConflict: "user_id,lesson", ignoreDuplicates: true });
}

export async function revokePro(db: Db, uid: string) {
  return db.from("custom_lessons").delete().eq("user_id", uid).in("lesson", PRO_KEYS);
}

export async function isPro(db: Db, uid: string) {
  const { data } = await db.from("custom_lessons").select("lesson").eq("user_id", uid).eq("lesson", PRO_KEYS[0]).maybeSingle();
  return !!data;
}
