import "server-only";
import { randomBytes } from "crypto";
import { admin } from "@/lib/server";

export const REF_DAYS = 30;
export const BONUS_AFTER = 15; // sales before the bonus rate kicks in
export const BONUS_RATE = 40; // percent, from the 16th sale on (never lowers a higher rate) // how long a referral link is remembered in the visitor's browser
export const validCode = (c: unknown): c is string => typeof c === "string" && /^[a-z0-9]{4,24}$/.test(c);

// The person's referral code, created the first time they ask for it.
export async function codeFor(userId: string): Promise<{ code: string; rate: number; payout_email: string | null } | null> {
  const db = admin();
  const { data } = await db.from("referrers").select("code,rate,payout_email").eq("user_id", userId).maybeSingle();
  if (data) return data;
  for (let i = 0; i < 5; i++) {
    const code = randomBytes(5).toString("hex").replace(/[^a-z0-9]/g, "").slice(0, 8);
    const { data: row, error } = await db.from("referrers").insert({ user_id: userId, code }).select("code,rate,payout_email").single();
    if (!error && row) return row;
    if (error && !/duplicate|unique/i.test(error.message)) return null; // table missing etc.
  }
  return null;
}

export async function referrerOf(code: string): Promise<{ user_id: string; rate: number } | null> {
  if (!validCode(code)) return null;
  const { data } = await admin().from("referrers").select("user_id,rate").eq("code", code).maybeSingle();
  return data ?? null;
}
