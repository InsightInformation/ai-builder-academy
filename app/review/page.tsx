"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { api, sb } from "@/lib/client";

// Students leave a review here. It shows on the site only after it's approved and only if they agree.
export default function Review() {
  const [state, setState] = useState<"loading" | "signin" | "form" | "done">("loading");
  const [rating, setRating] = useState(0);
  const [body, setBody] = useState("");
  const [name, setName] = useState("");
  const [consent, setConsent] = useState(true);
  const [knows, setKnows] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    (async () => {
      const s = (await sb()?.auth.getSession())?.data.session;
      if (!s) return setState("signin");
      const full = String(s.user.user_metadata?.full_name || s.user.user_metadata?.name || "").trim();
      if (full) { const [f, l] = full.split(/\s+/); setName(l ? `${f} ${l[0]}.` : f); }
      try {
        const r = await api<{ review: { rating: number; body: string; display_name: string; consent: boolean; knows_founder: boolean } | null }>("/api/review");
        if (r.review) { setRating(r.review.rating); setBody(r.review.body); setName(r.review.display_name); setConsent(r.review.consent); setKnows(r.review.knows_founder); }
      } catch {}
      setState("form");
    })();
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr("");
    if (!rating) return setErr("Tap a star rating first.");
    setBusy(true);
    try { await api("/api/review", { rating, body, displayName: name, consent, knowsFounder: knows }); setState("done"); }
    catch (x) { setErr((x as Error).message); }
    setBusy(false);
  }

  return (
    <>
      <Header />
      <main className="band"><div className="wrap rvf">
        <h1>How's the course going?</h1>
        {state === "loading" && <p>Loading…</p>}
        {state === "signin" && (
          <>
            <p>Sign in with the email you use for the course, and you'll come right back here.</p>
            <Link className="btn" href="/login?mode=login&next=/review">Sign in to leave a review</Link>
          </>
        )}
        {state === "done" && (
          <>
            <p><b>Thank you!</b> Your review is in. If you agreed to share it, it can appear on the site once it's checked.</p>
            <Link className="btn" href="/learn">Back to the course</Link>
          </>
        )}
        {state === "form" && (
          <form onSubmit={submit}>
            <p>An honest review helps other people decide if this course is right for them. Good or bad, we want to hear it.</p>
            <label>Your rating</label>
            <div className="rvf-stars" role="radiogroup" aria-label="Rating">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} star${n > 1 ? "s" : ""}`}
                  className={n <= rating ? "on" : ""} onClick={() => setRating(n)}>★</button>
              ))}
            </div>
            <label htmlFor="rv-body">What would you tell a friend about it?</label>
            <textarea id="rv-body" value={body} onChange={(e) => setBody(e.target.value)} maxLength={1200}
              placeholder="What did you build or learn? What did you like, and what could be better?" />
            <label htmlFor="rv-name">Name to show</label>
            <input id="rv-name" type="text" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} placeholder="e.g. Jordan M." />
            <label className="rvf-check"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
              <span>AI Builder Academy can show my review and this name on its website and ads.</span></label>
            <label className="rvf-check"><input type="checkbox" checked={knows} onChange={(e) => setKnows(e.target.checked)} />
              <span>I know the founder personally (we'll note that next to your review).</span></label>
            {err && <p className="err">{err}</p>}
            <button className="btn" disabled={busy} style={{ marginTop: 18 }}>{busy ? "Sending…" : "Submit review"}</button>
          </form>
        )}
      </div></main>
    </>
  );
}
