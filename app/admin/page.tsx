"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import { api, sb } from "@/lib/client";

type Stats = {
  students: number; enrolled: number; certificates: number; conversion: number;
  revenue: { amount: number; refunded: number; currency: string; payments: number } | null;
  modules: { module: number; title: string; takers: number; passed: number; attempts: number; avgBest: number }[];
  recent: { email: string; created: string; provider: string; paid: boolean }[];
};

export default function Admin() {
  const router = useRouter();
  const [s, setS] = useState<Stats | null>(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      const { data } = (await sb()?.auth.getSession()) ?? { data: { session: null } };
      if (!data.session) return router.replace("/login?mode=login");
      try { setS(await api<Stats>("/api/admin/stats")); } catch (e) { setErr((e as Error).message); }
    })();
  }, [router]);

  const money = (n: number, c: string) => n.toLocaleString("en-US", { style: "currency", currency: c });
  return (
    <>
      <Header />
      <main className="band"><div className="wrap">
        <h1>Academy dashboard</h1>
        {err ? <p className="err">{err}</p> : !s ? <p style={{ color: "var(--mute)" }}>Loading…</p> : (
          <>
            <div className="kpis">
              <div><span>Students</span><b>{s.students}</b></div>
              <div><span>Enrolled (paid)</span><b>{s.enrolled}</b></div>
              <div><span>Free → paid</span><b>{s.conversion}%</b></div>
              <div><span>Net revenue (last 100 payments)</span><b>{s.revenue ? money(s.revenue.amount, s.revenue.currency) : "—"}</b>{s.revenue && s.revenue.refunded > 0 && <span>{money(s.revenue.refunded, s.revenue.currency)} refunded</span>}</div>
              <div><span>Certificates issued</span><b>{s.certificates}</b></div>
            </div>
            <h2 style={{ fontSize: 22, marginTop: 30 }}>Unit tests</h2>
            <div className="tw"><table className="restable">
              <thead><tr><th>Module</th><th>Took test</th><th>Passed</th><th>Pass rate</th><th>Avg best score</th><th>Attempts</th></tr></thead>
              <tbody>{s.modules.map((m) => (
                <tr key={m.module}><td>{m.module}. {m.title}</td><td>{m.takers}</td><td>{m.passed}</td><td>{m.takers ? Math.round((m.passed / m.takers) * 100) : 0}%</td><td>{m.avgBest}%</td><td>{m.attempts}</td></tr>
              ))}</tbody>
            </table></div>
            <p className="small">A low pass rate or many attempts on one module usually means a lesson needs clearer explanation.</p>
            <h2 style={{ fontSize: 22, marginTop: 30 }}>Newest students</h2>
            <div className="tw"><table className="restable">
              <thead><tr><th>Email</th><th>Joined</th><th>Signed in with</th><th>Paid</th></tr></thead>
              <tbody>{s.recent.map((u) => (
                <tr key={u.email + u.created}><td>{u.email}</td><td>{new Date(u.created).toLocaleDateString()}</td><td>{u.provider}</td><td>{u.paid ? "Yes" : "—"}</td></tr>
              ))}</tbody>
            </table></div>
          </>
        )}
      </div></main>
    </>
  );
}
