"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/client";
import { storedRef } from "@/components/RefCapture";
import type { Page } from "@/lib/types";

type Data = { t: string; s: string; ch: { t: string; pg: Page[] }[]; access: boolean; signedIn: boolean };
const KEY = "aiba_work_done";
// Same shuffle as the main course, so the right answer isn't always in the same spot.
function order(n: number, seed: number) {
  const a = [...Array(n).keys()];
  let s = seed;
  for (let i = n - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const hash = (str: string) => [...str].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const fix = (h: string) => h.replace(/<table>/g, '<div class="tw"><table>').replace(/<\/table>/g, "</table></div>");

// The "AI for Your Job" mini-course: a simple lesson list, one lesson at a time, with its quick check.
export default function WorkCourse() {
  const [d, setD] = useState<Data | null>(null);
  const [cur, setCur] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [done, setDone] = useState<Record<number, true>>({});
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const sid = new URLSearchParams(window.location.search).get("sid");
    api<Data>(`/api/work${sid ? `?sid=${encodeURIComponent(sid)}` : ""}`).then(setD).catch(() => setErr("Couldn't load the lessons. Please refresh."));
    try { setDone(JSON.parse(localStorage.getItem(KEY) || "{}")); } catch {}
  }, []);
  if (err) return <p className="small">{err}</p>;
  if (!d) return <p className="small">Loading…</p>;
  const pages = d.ch.flatMap((c) => c.pg);
  const p = pages[cur];
  const locked = !p.b;
  const buy = async () => {
    if (!d.signedIn) { window.location.href = "/login?next=/work"; return; }
    setBusy(true); setErr("");
    try { const { url } = await api<{ url: string }>("/api/work", { ref: storedRef() }); window.location.href = url; }
    catch (e) { setErr((e as Error).message); setBusy(false); }
  };
  const go = (i: number) => { setCur(i); setPick(null); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const answer = (i: number) => {
    setPick(i);
    if (i === p.q.a) { const n = { ...done, [cur]: true as const }; setDone(n); try { localStorage.setItem(KEY, JSON.stringify(n)); } catch {} }
  };
  const solved = !!done[cur] || pick === p.q.a;
  return (
    <div>
      <nav aria-label="Lessons" style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "18px 0" }}>
        {pages.map((x, i) => (
          <button key={i} className={`btn ${i === cur ? "" : "ghost"}`} style={{ minHeight: 36, padding: "0 12px" }} onClick={() => go(i)} aria-current={i === cur}>
            {i + 1}{done[i] ? " ✓" : !x.b ? " 🔒" : ""}
          </button>
        ))}
      </nav>
      <h2>{p.t}</h2>
      {locked ? (
        <div className="invite">
          <strong>Unlock all 8 lessons for $15</strong>
          <div className="small">One payment, yours to keep. 14-day refund, no questions asked. Already own the full course? <Link href="/login?next=/work">Log in</Link> and it&apos;s included.</div>
          <div><button className="btn" onClick={buy} disabled={busy}>{busy ? "Opening checkout…" : d.signedIn ? "Unlock for $15" : "Create a free account to unlock"}</button></div>
          <div className="small">Secure checkout by Stripe. We never see your card number.</div>
          {err && <div className="small">{err}</div>}
        </div>
      ) : (
        <>
          <div className="body" dangerouslySetInnerHTML={{ __html: fix(p.b) }} />
          <div className="check">
            <h3>Quick check</h3>
            <div style={{ fontWeight: 600 }}>{p.q.q}</div>
            {order(p.q.o.length, hash(p.t)).map((i) => (
              <button key={i} className={`opt ${solved && i === p.q.a ? "right" : ""}`} disabled={solved} onClick={() => answer(i)}>{p.q.o[i]}</button>
            ))}
            {solved && <div className="why"><strong>Correct.</strong> {p.q.w}</div>}
            {!solved && pick !== null && <div className="why miss"><strong>Not quite.</strong> {p.q.w}</div>}
          </div>
        </>
      )}
      <div className="pager" style={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
        <button className="btn ghost" disabled={cur === 0} onClick={() => go(cur - 1)}>Back</button>
        {cur < pages.length - 1 && <button className="btn" onClick={() => go(cur + 1)}>Next lesson</button>}
      </div>
    </div>
  );
}
