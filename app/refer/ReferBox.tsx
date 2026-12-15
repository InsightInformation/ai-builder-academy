"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { sb, api } from "@/lib/client";

type Ref = { link: string; rate: number; payoutEmail: string | null; sales: number; pending: number; paid: number };
const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

// Shows the signed-in person's referral link, sales and payout email. Signed out: a button to make a free account.
export default function ReferBox() {
  const [state, setState] = useState<"loading" | "out" | "in" | "error">("loading");
  const [r, setR] = useState<Ref | null>(null);
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    (async () => {
      const s = await sb()?.auth.getSession();
      if (!s?.data.session) return setState("out");
      try { const x = await api<Ref>("/api/referral"); setR(x); setEmail(x.payoutEmail || ""); setState("in"); }
      catch { setState("error"); }
    })();
  }, []);
  if (state === "loading") return <p className="small">Loading…</p>;
  if (state === "out") return (
    <p><Link className="btn" href="/login?next=/refer">Get my link (free account)</Link></p>
  );
  if (state === "error" || !r) return <p className="small">Referral links aren&apos;t available right now. Email hello@aibuilderacademy.app and we&apos;ll set yours up.</p>;
  const copy = async () => { try { await navigator.clipboard.writeText(r.link); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {} };
  const save = async () => { setMsg(""); try { await api("/api/referral", { payoutEmail: email }); setMsg("Saved."); } catch (e) { setMsg((e as Error).message); } };
  return (
    <div className="invite">
      <strong>Your link</strong>
      <div className="invite-link">
        <input readOnly value={r.link} onFocus={(e) => e.currentTarget.select()} aria-label="Your referral link" />
        <button className="btn ghost" onClick={copy}>{copied ? "Copied" : "Copy link"}</button>
      </div>
      <div className="invite-stats">
        <span><b>{r.sales}</b> sale{r.sales === 1 ? "" : "s"}</span>
        <span><b>{usd(r.pending)}</b> pending</span>
        <span><b>{usd(r.paid)}</b> paid</span>
      </div>
      <strong>Where should we send your money?</strong>
      <div className="invite-link">
        <input type="email" placeholder="Your PayPal email" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="PayPal email for payouts" />
        <button className="btn ghost" onClick={save}>Save</button>
        {msg && <span className="small">{msg}</span>}
      </div>
    </div>
  );
}
