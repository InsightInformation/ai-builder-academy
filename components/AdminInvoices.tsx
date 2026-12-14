"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/client";

type Inv = { id: string; school: string; billing_email: string; teacher_email: string | null; seats: number; amount_cents: number; status: string; code: string | null; url: string | null; created_at: string };

// Admin: send a school a Stripe invoice for student seats. When they pay, the class code is created and emailed automatically.
export default function AdminInvoices() {
  const [list, setList] = useState<Inv[] | null>(null);
  const [f, setF] = useState({ school: "", billingEmail: "", teacherEmail: "", seats: "30" });
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const load = () => api<{ invoices: Inv[] }>("/api/admin/invoice").then((r) => setList(r.invoices)).catch((e) => setMsg((e as Error).message));
  useEffect(() => { load(); }, []);
  const seats = Number(f.seats) || 0;
  const total = seats * (seats >= 100 ? 29 : 39);
  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!confirm(`Send ${f.school} a Stripe invoice for ${seats} seats, total $${total.toLocaleString()}, to ${f.billingEmail}?`)) return;
    setBusy(true); setMsg("");
    try {
      const r = await api<{ url: string; amount: number }>("/api/admin/invoice", { ...f, seats });
      setMsg(`Invoice sent for $${r.amount.toLocaleString()}. When it's paid, the class code is created and emailed automatically.`);
      setF({ school: "", billingEmail: "", teacherEmail: "", seats: "30" }); load();
    } catch (e) { setMsg((e as Error).message); }
    setBusy(false);
  };
  const inp = { minHeight: 40, font: "inherit", padding: "0 10px", borderRadius: 8, border: "1px solid var(--line2)", background: "var(--card)", color: "var(--ink)" } as const;
  return (
    <>
      <h2 style={{ fontSize: 22, marginTop: 30 }}>Schools: invoices</h2>
      <p className="small">$39 per student, $29 per student at 100+, 10 seats minimum. Stripe emails the invoice; schools can pay online within 30 days.</p>
      <form onSubmit={send} style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
        <input style={{ ...inp, flex: "1 1 200px" }} placeholder="School name" value={f.school} onChange={(e) => setF({ ...f, school: e.target.value })} required />
        <input style={{ ...inp, flex: "1 1 200px" }} type="email" placeholder="Billing email" value={f.billingEmail} onChange={(e) => setF({ ...f, billingEmail: e.target.value })} required />
        <input style={{ ...inp, flex: "1 1 200px" }} type="email" placeholder="Teacher email (optional)" value={f.teacherEmail} onChange={(e) => setF({ ...f, teacherEmail: e.target.value })} />
        <input style={{ ...inp, width: 90 }} type="number" min={10} max={5000} value={f.seats} onChange={(e) => setF({ ...f, seats: e.target.value })} aria-label="Seats" />
        <button className="btn red" disabled={busy}>{busy ? "Sending…" : `Send invoice ($${total.toLocaleString()})`}</button>
      </form>
      {msg && <p className="small" style={{ marginTop: 8 }}>{msg}</p>}
      {list && list.length > 0 && (
        <div className="tw"><table className="restable">
          <thead><tr><th>Sent</th><th>School</th><th>Seats</th><th>Amount</th><th>Status</th><th>Class code</th></tr></thead>
          <tbody>{list.map((i) => (
            <tr key={i.id}><td>{i.created_at.slice(0, 10)}</td><td>{i.school}<div className="small">{i.billing_email}</div></td><td>{i.seats}</td><td>${(i.amount_cents / 100).toLocaleString()}</td>
              <td>{i.url ? <a href={i.url} target="_blank" rel="noreferrer">{i.status}</a> : i.status}</td><td>{i.code ? <code>{i.code}</code> : "After payment"}</td></tr>))}</tbody>
        </table></div>
      )}
    </>
  );
}
