import "server-only";
import { createHmac, timingSafeEqual } from "crypto";
import { admin } from "@/lib/server";
import { validCode } from "@/lib/referral";

// Creator affiliate invites: a signed link carrying the creator's custom code and commission rate.
// No table needed; the code and rate are written to `referrers` when the creator claims it.
const key = () => process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const mac = (s: string) => createHmac("sha256", key()).update(`creator:${s}`).digest("base64url").slice(0, 22);

export function inviteToken(code: string, rate: number): string {
  const body = `${code}.${rate}`;
  return `${body}.${mac(body)}`;
}

export function readInvite(token: unknown): { code: string; rate: number } | null {
  if (typeof token !== "string" || !key()) return null;
  const m = /^([a-z0-9]{3,24})\.(\d{1,2})\.([A-Za-z0-9_-]{22})$/.exec(token);
  if (!m) return null;
  const want = Buffer.from(mac(`${m[1]}.${m[2]}`));
  const got = Buffer.from(m[3]);
  if (want.length !== got.length || !timingSafeEqual(want, got)) return null;
  const rate = Number(m[2]);
  return rate >= 1 && rate <= 60 ? { code: m[1], rate } : null;
}

// Gives the signed-in creator their custom code and rate. Fails if another account already owns the code.
export async function claimInvite(userId: string, inv: { code: string; rate: number }): Promise<string | null> {
  const db = admin();
  const { data: owner } = await db.from("referrers").select("user_id").eq("code", inv.code).maybeSingle();
  if (owner && owner.user_id !== userId) return "That link name is already taken. Ask us for a new invite.";
  const { data: mine } = await db.from("referrers").select("code").eq("user_id", userId).maybeSingle();
  const { error } = mine
    ? await db.from("referrers").update({ code: inv.code, rate: inv.rate }).eq("user_id", userId)
    : await db.from("referrers").insert({ user_id: userId, code: inv.code, rate: inv.rate });
  return error ? "Couldn't set up your link. Please try again." : null;
}

export const creatorCode = (handle: string) => handle.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 24);
export { validCode };
