import { NextResponse } from "next/server";
import { admin, isAdmin, userFrom } from "@/lib/server";

// Admin: after sending someone their PayPal payout, mark their due commissions (past the refund window) as paid.
export async function POST(req: Request) {
  const user = await userFrom(req);
  if (!user || !isAdmin(user)) return NextResponse.json({ error: "Admins only." }, { status: 403 });
  const body = await req.json().catch(() => ({}));
  const referrer = String(body?.referrer || "");
  if (!/^[0-9a-f-]{36}$/.test(referrer)) return NextResponse.json({ error: "Bad request." }, { status: 400 });
  const cutoff = new Date(Date.now() - 14 * 864e5).toISOString();
  const { error } = await admin().from("referrals").update({ status: "paid" }).eq("referrer", referrer).eq("status", "pending").lt("created_at", cutoff);
  if (error) return NextResponse.json({ error: "Couldn't update." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
