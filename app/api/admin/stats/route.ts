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

  let revenue: { amount: number; currency: string; payments: number } | null = null;
  if (process.env.STRIPE_SECRET_KEY) {
    try {
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
      const list = await stripe.paymentIntents.list({ limit: 100 });
      const ok = list.data.filter((p) => p.status === "succeeded");
      revenue = { amount: ok.reduce((n, p) => n + p.amount_received, 0) / 100, currency: (ok[0]?.currency ?? "usd").toUpperCase(), payments: ok.length };
    } catch {
      revenue = null;
    }
  }

  const recent = users
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, 25)
    .map((u) => ({ email: u.email ?? "", created: u.created_at, provider: u.app_metadata?.provider ?? "email", paid: paidIds.has(u.id) }));

  return NextResponse.json({
    students: users.length,
    enrolled: paidIds.size,
    certificates: certs ?? 0,
    conversion: users.length ? Math.round((paidIds.size / users.length) * 100) : 0,
    revenue,
    modules,
    recent,
  });
}
