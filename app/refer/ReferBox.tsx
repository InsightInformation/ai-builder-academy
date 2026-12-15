"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { sb, api } from "@/lib/client";

type Ref = { link: string; rate: number; bonusAfter: number; bonusRate: number; payoutEmail: string | null; sales: number; pending: number; paid: number };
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
      {r.bonusRate > r.rate && (
        <div className="small">
          {r.sales >= r.bonusAfter ? <b>Bonus unlocked: you now earn {r.bonusRate}% on every sale.</b>
            : <>You earn {r.rate}% now. After {r.bonusAfter} sales, every sale after that pays <b>{r.bonusRate}%</b>. {r.bonusAfter - r.sales} to go.</>}
        </div>
      )}
      <strong>Post it your way</strong>
      <div className="small">Make it your own: your face, your voice, your style. The only must-haves are your link and saying it&apos;s an ad (#ad). Sales through your link show up above automatically, so there&apos;s nothing to claim.</div>
      <div className="invite-link">
        <button className="btn" onClick={async () => { try { if (navigator.share) await navigator.share({ title: "AI Builder Academy", text: "Learn to build real apps with AI. First module is free.", url: `https://${r.link.replace(/^https?:\/\//, "")}` }); else { await navigator.clipboard.writeText(r.link); setMsg("Link copied."); } } catch {} }}>Share my link</button>
      </div>
      <details>
        <summary className="small" style={{ cursor: "pointer" }}><b>Things you can say</b> (facts, in any words you like)</summary>
        <ul className="small">
          <li>Teaches you to build real apps with AI tools, starting from zero. No coding background needed.</li>
          <li>Goes all the way: your first live web page, then logins, a database and real payments with Stripe.</li>
          <li>Short lessons with a quick check on every page, so you actually learn it.</li>
          <li>Module 0 is free. The full course is $97 right now (founding price), and there&apos;s a $20 starter option.</li>
          <li>14-day refund if you&apos;ve done under 25% of it.</li>
          <li>There&apos;s also a $15 mini-course for using AI at your job (no coding).</li>
          <li>Please don&apos;t promise income or results.</li>
        </ul>
      </details>
      <div className="small"><b>Or use ours:</b> download a video and copy a caption.</div>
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
