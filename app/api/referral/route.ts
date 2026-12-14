import { NextResponse } from "next/server";
import { admin, userFrom } from "@/lib/server";
import { codeFor } from "@/lib/referral";

export const dynamic = "force-dynamic";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.aibuilderacademy.app";

// The signed-in person's referral link and earnings. POST { payoutEmail } saves where to send payouts.
export async function GET(req: Request) {
  const user = await userFrom(req);
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  const r = await codeFor(user.id);
  if (!r) return NextResponse.json({ error: "Referrals aren't available yet." }, { status: 503 });
  const { data: rows } = await admin().from("referrals").select("commission_cents,status").eq("referrer", user.id);
  const sum = (s: string) => (rows ?? []).filter((x) => x.status === s).reduce((n, x) => n + x.commission_cents, 0) / 100;
  return NextResponse.json({
    link: `${SITE_URL}/?ref=${r.code}`,
    rate: r.rate,
    payoutEmail: r.payout_email,
    sales: (rows ?? []).filter((x) => x.status !== "refunded").length,
    pending: sum("pending"),
    paid: sum("paid"),
  });
}

export async function POST(req: Request) {
  const user = await userFrom(req);
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const email = String(body?.payoutEmail || "").trim().slice(0, 200);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "That email doesn't look right." }, { status: 400 });
  const r = await codeFor(user.id);
  if (!r) return NextResponse.json({ error: "Referrals aren't available yet." }, { status: 503 });
  await admin().from("referrers").update({ payout_email: email || null }).eq("user_id", user.id);
  return NextResponse.json({ ok: true });
}
