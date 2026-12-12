"use client";

import Link from "next/link";
import { useState } from "react";

const COPY = {
  pro: {
    h: "Get certified in AI software development, starting from zero",
    p: "No experience, no degree, no math. Every lesson is short, written in plain English and shown step by step with screenshots. You finish certified and able to build and launch your own software.",
    l: [
      "Made for total beginners: if you can type, you can do this",
      "Lessons take 10 to 15 minutes, one small step at a time",
      "AI writes the code; you learn to direct it",
      "Quick checks and a 75% unit test confirm you've got it",
      "Certificate of completion with a unique, verifiable ID",
    ],
  },
  idea: {
    h: "Got an idea? Turn it into real software, even if you've never coded",
    p: "If you can explain your idea in plain English, AI can build it. We show you exactly what to click and type, one screenshot at a time, until your idea is live and taking payments.",
    l: [
      "Your first live web page in under an hour",
      "No coding experience needed, ever",
      "Build 5 real apps, ending with your own idea",
      "Learn to take payments and find your first users",
    ],
  },
};

const Tick = () => (
  <span className="tick">
    <svg width="12" height="12" viewBox="0 0 12 12"><path d="M2 6.5 5 9l5-6" stroke="#fff" strokeWidth="2" fill="none" /></svg>
  </span>
);

export default function Hero() {
  const [k, setK] = useState<"pro" | "idea">("pro");
  const c = COPY[k];
  return (
    <div className="band hero">
      <div className="wrap">
        <div>
          <div className="kicker">AI is the new frontier. Get there first.</div>
          <br />
          <div className="tabs" role="tablist" aria-label="Choose your goal">
            <button role="tab" aria-selected={k === "pro"} onClick={() => setK("pro")}>Get certified</button>
            <button role="tab" aria-selected={k === "idea"} onClick={() => setK("idea")}>Launch your idea</button>
          </div>
          <h1>{c.h}</h1>
          <p className="lede">{c.p}</p>
          <ul>{c.l.map((x) => <li key={x}><Tick /><span>{x}</span></li>)}</ul>
          <div className="ctas">
            <Link className="btn red" href="/learn">Start Module 0 free</Link>
            <a className="btn ghost" href="#curriculum">See the curriculum</a>
          </div>
        </div>
        <figure className="mock" aria-label="Preview of a lesson page with the progress meter" style={{ margin: 0 }}>
          <div className="bar"><i /><i /><i /></div>
          <div className="in">
            <div className="main">
              <div className="crumb">Module 5 · Accounts and security</div>
              <h3>Row-level security</h3>
              <div className="ln" style={{ width: "94%" }} /><div className="ln" style={{ width: "88%" }} /><div className="ln" style={{ width: "72%" }} />
              <div className="q"><strong>Knowledge check</strong><div>Slow page loads</div><div className="right">Users reading other users&apos; data ✓</div></div>
            </div>
            <div className="side">
              <svg viewBox="0 0 120 120" width="100%" style={{ maxWidth: 120, display: "block", margin: "auto" }}>
                <circle cx="60" cy="60" r="50" fill="none" stroke="var(--line)" strokeWidth="12" />
                <circle cx="60" cy="60" r="50" fill="none" stroke="var(--red)" strokeWidth="12" strokeLinecap="round" strokeDasharray="314" strokeDashoffset="182" transform="rotate(-90 60 60)" />
                <text x="60" y="66" textAnchor="middle" fontFamily="Inter Tight, Inter, system-ui, sans-serif" fontWeight="700" fontSize="24" fill="var(--ink)">42%</text>
              </svg>
              <div className="mods"><span>Module 3 <b>Passed 88%</b></span><span>Module 4 <b>Passed 100%</b></span><span>Module 5 <em>In progress</em></span><span style={{ color: "var(--mute)" }}>Module 6 Locked</span></div>
            </div>
          </div>
        </figure>
      </div>
    </div>
  );
}
