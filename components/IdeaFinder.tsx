"use client";

import { useState } from "react";
import { SITE } from "@/lib/config";
import { SALE, saleActive } from "@/lib/sale";
import { trackCheckout } from "@/lib/track";

type Idea = { name: string; what: string; who: string; ai: string; charge: string; steps: string[]; modules: string };
type Result = { ideas: Idea[]; plan: { week: string; goal: string }[] };

const TIMES = ["A few hours a week", "5–10 hours a week", "10–20 hours a week", "Full time"];
const GOALS = ["A side business", "My main work", "Build something I own", "Not sure yet"];

// "Find your AI business": the free entry point for ads. Ideas and a plan, then the course as the walkthrough.
export default function IdeaFinder() {
  const [skills, setSkills] = useState("");
  const [interests, setInterests] = useState("");
  const [time, setTime] = useState(TIMES[1]);
  const [goal, setGoal] = useState(GOALS[0]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [res, setRes] = useState<Result | null>(null);
  const sale = saleActive();
  const price = sale ? SALE.full : SITE.foundingPrice;

  async function go(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true); setErr("");
    try {
      const r = await fetch("/api/ideas", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ skills, interests, time, goal }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Something went wrong.");
      setRes(j);
      setTimeout(() => document.getElementById("if-results")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    } catch (e2) {
      setErr((e2 as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="if">
      <form className="if-form" onSubmit={go}>
        <label>What are you good at, or what have you done before?
          <textarea required maxLength={300} rows={2} value={skills} onChange={(e) => setSkills(e.target.value)} placeholder="e.g. I coach high school wrestling, I'm good with people, I've worked in retail" />
        </label>
        <label>What are you interested in?
          <textarea required maxLength={300} rows={2} value={interests} onChange={(e) => setInterests(e.target.value)} placeholder="e.g. fitness, real estate, local businesses, faith, music" />
        </label>
        <div className="if-row">
          <label>Time you can put in
            <select value={time} onChange={(e) => setTime(e.target.value)}>{TIMES.map((t) => <option key={t}>{t}</option>)}</select>
          </label>
          <label>What you want
            <select value={goal} onChange={(e) => setGoal(e.target.value)}>{GOALS.map((g) => <option key={g}>{g}</option>)}</select>
          </label>
        </div>
        <button className="st-go" disabled={busy}>{busy ? "Finding your business ideas…" : "Show me my business ideas"}</button>
        {err && <p className="if-err" role="alert">{err}</p>}
        <p className="if-fine">Free, no account needed. Takes about 15 seconds.</p>
      </form>

      {res && (
        <section id="if-results" className="if-results" aria-live="polite">
          <h2>Your 3 AI business ideas</h2>
          <div className="if-ideas">
            {res.ideas.map((x, i) => (
              <article key={i} className="if-idea">
                <span className="if-n">Idea {i + 1}</span>
                <h3>{x.name}</h3>
                <p>{x.what}</p>
                <dl>
                  <dt>Who it&apos;s for</dt><dd>{x.who}</dd>
                  <dt>How AI helps</dt><dd>{x.ai}</dd>
                  <dt>How it could charge</dt><dd>{x.charge}</dd>
                </dl>
                <h4>First steps</h4>
                <ol>{x.steps.map((s, j) => <li key={j}>{s}</li>)}</ol>
                {x.modules && <p className="if-mod">Taught in: {x.modules}</p>}
              </article>
            ))}
          </div>

          {res.plan.length > 0 && (
            <div className="if-plan">
              <h3>Your 30-day launch plan for idea 1</h3>
              <ul className="st-path">{res.plan.map((p, i) => <li key={i}><b>{p.week}</b><span>{p.goal}</span></li>)}</ul>
            </div>
          )}

          <div className="if-cta">
            <h3>Now build it, step by step.</h3>
            <p>The 30-Day Business Launch walks you through every step of this plan: your website or app, accounts, live payments, launch, and finding your first customers. No coding background needed.</p>
            <a className="st-go" href="/api/buy-now?from=/idea" onClick={() => { try { trackCheckout("full"); } catch {} }}>Get the full walkthrough for {price}</a>
            <a className="if-free" href="/learn?start=1&utm_source=idea">Or start the first lesson free</a>
            <p className="if-fine">{SITE.refundShort}. Ideas are suggestions to explore, not a promise of results. Results depend on your effort and your market.</p>
          </div>
        </section>
      )}
    </div>
  );
}
