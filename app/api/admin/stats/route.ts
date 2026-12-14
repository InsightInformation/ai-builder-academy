import { NextResponse } from "next/server";
import Stripe from "stripe";
import { admin, isAdmin, M, userFrom } from "@/lib/server";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const user = await userFrom(req);
  if (!user || !isAdmin(user)) return NextResponse.json({ error: "Admins only." }, { status: 403 });
  const db = admin();

  const { data: usersPage } = await db.auth.admin.listUsers({ page: 1, perPage: 1000 });
  const users = usersPage?.users ?? [];
  const { data: enrolls } = await db.from("enrollments").select("user_id,paid,created_at");
  const { data: results } = await db.from("test_results").select("module,passed,attempts,best");
  const { count: certs } = await db.from("certificates").select("id", { count: "exact", head: true });

  const paidIds = new Set((enrolls ?? []).filter((e) => e.paid).map((e) => e.user_id));
  const modules = M.map((m, i) => {
    const r = (results ?? []).filter((x) => x.module === i);
    const passed = r.filter((x) => x.passed).length;
    const attempts = r.reduce((n, x) => n + (x.attempts || 0), 0);
    const avg = r.length ? Math.round(r.reduce((n, x) => n + x.best, 0) / r.length) : 0;
    return { module: i, title: m.t, takers: r.length, passed, attempts, avgBest: avg };
  });

  let revenue: { amount: number; refunded: number; currency: string; payments: number } | null = null;
  if (process.env.STRIPE_SECRET_KEY) {
    try {
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
      // Net revenue: paid charges minus refunds.
      const list = await stripe.charges.list({ limit: 100 });
      const ok = list.data.filter((c) => c.status === "succeeded" && c.paid);
      const net = ok.reduce((n, c) => n + (c.amount_captured - c.amount_refunded), 0);
      const refunded = ok.reduce((n, c) => n + c.amount_refunded, 0);
      revenue = {
        amount: net / 100,
        refunded: refunded / 100,
        currency: (ok[0]?.currency ?? "usd").toUpperCase(),
        payments: ok.filter((c) => !c.refunded).length,
      };
    } catch {
      revenue = null;
    }
  }

  const recent = users
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, 25)
    .map((u) => ({ email: u.email ?? "", created: u.created_at, provider: u.app_metadata?.provider ?? "email", paid: paidIds.has(u.id) }));

  // Referral payouts: pending commissions grouped by referrer; "due" = past the 14-day refund window.
  const { data: refs } = await db.from("referrals").select("referrer,commission_cents,status,created_at");
  const { data: refBy } = await db.from("referrers").select("user_id,code,rate,payout_email");
  const emailOf = new Map(users.map((u) => [u.id, u.email ?? ""]));
  const cutoff = Date.now() - 14 * 864e5;
  const payouts = (refBy ?? []).map((r) => {
    const mine = (refs ?? []).filter((x) => x.referrer === r.user_id);
    const sum = (f: (x: (typeof mine)[number]) => boolean) => mine.filter(f).reduce((n, x) => n + x.commission_cents, 0) / 100;
    return {
      userId: r.user_id, email: emailOf.get(r.user_id) ?? "", code: r.code, rate: r.rate, payoutEmail: r.payout_email,
      sales: mine.filter((x) => x.status !== "refunded").length,
      due: sum((x) => x.status === "pending" && new Date(x.created_at).getTime() < cutoff),
      waiting: sum((x) => x.status === "pending" && new Date(x.created_at).getTime() >= cutoff),
      paid: sum((x) => x.status === "paid"),
    };
  }).filter((p) => p.sales > 0 || p.paid > 0).sort((a, b) => b.due - a.due);

  return NextResponse.json({
    payouts,
    students: users.length,
    enrolled: paidIds.size,
    certificates: certs ?? 0,
    conversion: users.length ? Math.round((paidIds.size / users.length) * 100) : 0,
    revenue,
    modules,
    recent,
  });
}
