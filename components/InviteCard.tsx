"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/client";

type Ref = { link: string; rate: number; payoutEmail: string | null; sales: number; pending: number; paid: number };
const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

// Dashboard card: the student's referral link and what they've earned.
export default function InviteCard() {
  const [r, setR] = useState<Ref | null>(null);
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  useEffect(() => {
    api<Ref>("/api/referral").then((x) => { setR(x); setEmail(x.payoutEmail || ""); }).catch(() => {});
  }, []);
  if (!r) return null;
  const copy = async () => {
    try { await navigator.clipboard.writeText(r.link); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
  };
  const save = async () => {
    setMsg("");
    try { await api("/api/referral", { payoutEmail: email }); setMsg("Saved."); } catch (e) { setMsg((e as Error).message); }
  };
  return (
    <div className="invite">
      <div>
        <strong>Invite friends, earn {r.rate}%</strong>
        <div className="small">Share your link. When someone buys through it, you earn {r.rate}% of what they pay, sent by PayPal each month once their refund window has passed.</div>
      </div>
      <div className="invite-link">
        <input readOnly value={r.link} onFocus={(e) => e.currentTarget.select()} aria-label="Your referral link" />
        <button className="btn ghost" onClick={copy}>{copied ? "Copied" : "Copy link"}</button>
      </div>
      <div className="invite-stats">
        <span><b>{r.sales}</b> sale{r.sales === 1 ? "" : "s"}</span>
        <span><b>{usd(r.pending)}</b> pending</span>
        <span><b>{usd(r.paid)}</b> paid</span>
      </div>
      {(r.sales > 0 || r.payoutEmail) && (
        <div className="invite-link">
          <input type="email" placeholder="PayPal email for payouts" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="PayPal email for payouts" />
          <button className="btn ghost" onClick={save}>Save</button>
          {msg && <span className="small">{msg}</span>}
        </div>
      )}
    </div>
  );
}
