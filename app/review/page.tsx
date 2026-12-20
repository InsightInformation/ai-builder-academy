"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { api, sb } from "@/lib/client";

// One simple form: stars, a few words, a name, an email. No account or sign-in needed.
// Every review waits for approval, and only shows on the site if the person agrees.
export default function Review() {
  const [ready, setReady] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [done, setDone] = useState(false);
  const [rating, setRating] = useState(0);
  const [body, setBody] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(true);
  const [knows, setKnows] = useState(false);
  const [trap, setTrap] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    (async () => {
      const s = (await sb()?.auth.getSession())?.data.session;
      if (s) {
        setSignedIn(true);
        const full = String(s.user.user_metadata?.full_name || s.user.user_metadata?.name || "").trim();
        if (full) { const [f, l] = full.split(/\s+/); setName(l ? `${f} ${l[0]}.` : f); }
        try {
          const r = await api<{ review: { rating: number; body: string; display_name: string; consent: boolean; knows_founder: boolean } | null }>("/api/review");
          if (r.review) { setRating(r.review.rating); setBody(r.review.body); setName(r.review.display_name); setConsent(r.review.consent); setKnows(r.review.knows_founder); }
        } catch {}
      }
      setReady(true);
    })();
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr("");
    if (!rating) return setErr("Tap a star rating first.");
    if (!signedIn && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) return setErr("Enter your email.");
    setBusy(true);
    try {
      await api("/api/review", { rating, body, displayName: name, consent, knowsFounder: knows, email: signedIn ? undefined : email.trim(), website: trap });
      setDone(true);
    } catch (x) { setErr((x as Error).message); }
    setBusy(false);
  }

  return (
    <>
      <Header />
      <main className="band"><div className="wrap rvf">
        <h1>Leave a quick review</h1>
        {done ? (
          <>
            <p><b>Thank you!</b> Your review is in. If you agreed to share it, it can appear on the site once it's checked.</p>
            <Link className="btn" href="/free">Try the free lesson</Link>
          </>
        ) : !ready ? <p>Loading…</p> : (
          <form onSubmit={submit}>
            <p>Takes about 30 seconds. Honest feedback, good or bad, helps other people decide if this course is right for them.</p>
            <label>Your rating</label>
            <div className="rvf-stars" role="radiogroup" aria-label="Rating">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} star${n > 1 ? "s" : ""}`}
                  className={n <= rating ? "on" : ""} onClick={() => setRating(n)}>★</button>
              ))}
            </div>
            <label htmlFor="rv-body">What would you tell a friend about it?</label>
            <ul className="small rvf-tips">
              <li>What did you build or learn?</li>
              <li>What clicked, or what could be better?</li>
              <li>Who would you recommend it to?</li>
            </ul>
            <textarea id="rv-body" value={body} onChange={(e) => setBody(e.target.value)} maxLength={1200}
              placeholder="e.g. I'd never coded before and had my first page online in the first lesson. The AI tutor explained things when I got stuck…" />
            <label htmlFor="rv-name">Name to show</label>
            <input id="rv-name" type="text" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} placeholder="e.g. Jordan M." />
            {!signedIn && (
              <>
                <label htmlFor="rv-email">Your email</label>
                <input id="rv-email" type="text" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                <p className="small" style={{ marginTop: 6 }}>Only to confirm you're a real person. Never shown or shared.</p>
              </>
            )}
            <input type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} aria-hidden="true"
              style={{ position: "absolute", left: "-9999px", width: 1, height: 1 }} name="website" />
            <label className="rvf-check"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
              <span>AI Builder Academy can show my review and this name on its website and ads.</span></label>
            <label className="rvf-check"><input type="checkbox" checked={knows} onChange={(e) => setKnows(e.target.checked)} />
              <span>I know the founder personally (we'll note that next to your review).</span></label>
            {err && <p className="err">{err}</p>}
            <button className="btn" disabled={busy} style={{ marginTop: 18 }}>{busy ? "Sending…" : "Submit review"}</button>
            <p className="small" style={{ marginTop: 14 }}>Haven't tried it yet? <Link href="/free">Take the free first lesson</Link> first (about 10 minutes).</p>
          </form>
        )}
      </div></main>
    </>
  );
}
