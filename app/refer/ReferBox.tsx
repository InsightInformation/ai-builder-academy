"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { sb, api } from "@/lib/client";

type Ref = { link: string; rate: number; payoutEmail: string | null; sales: number; pending: number; paid: number };
const VIDEOS = [
  ["first", "Your app idea has an expiration date"],
  ["gap", "Most people use AI to write emails"],
  ["now", "Everyone says AI will change everything"],
  ["own", "That idea you keep putting off"],
  ["pov", "POV: you stopped watching other people build"],
];
const captions = (l: string) => [
  `Most people use AI to write emails. This course teaches you to build actual apps with it, from zero. First module's free 👇\n${l}\n#ad`,
  `If you've had an app idea sitting in your notes for months, this is how you finally build it. Step by step, no coding background. Free to start:\n${l}\n#ad`,
  `Want to build stuff with AI instead of just chatting with it? Start here. It's free to start, goes all the way to a live app with logins and payments.\n${l}\n#ad`,
];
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
      <strong>Post kit</strong>
      <div className="small">Grab a video, paste a caption, put your link in your bio. Every sale through your link shows up above automatically. You don&apos;t have to do anything to claim it.</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {VIDEOS.map(([f, t]) => <a key={f} className="btn ghost" style={{ minHeight: 36 }} href={`/kit/${f}.mp4`} download>{t}</a>)}
      </div>
      {captions(r.link).map((c, i) => (
        <div key={i} className="invite-link">
          <textarea readOnly value={c} rows={4} style={{ width: "100%", font: "inherit", padding: 8 }} aria-label={`Caption ${i + 1}`} />
          <button className="btn ghost" onClick={async () => { try { await navigator.clipboard.writeText(c); setMsg(`Caption ${i + 1} copied.`); } catch {} }}>Copy</button>
        </div>
      ))}
      <strong>Where should we send your money?</strong>
      <div className="invite-link">
        <input type="email" placeholder="Your PayPal email" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="PayPal email for payouts" />
        <button className="btn ghost" onClick={save}>Save</button>
        {msg && <span className="small">{msg}</span>}
      </div>
    </div>
  );
}
