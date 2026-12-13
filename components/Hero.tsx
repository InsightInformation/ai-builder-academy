"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE } from "@/lib/config";

const COPY = {
  idea: {
    h: <>Build the software<br /> people pay for</>,
    p: "AI just turned software building into a skill anyone can learn. In six weeks you go from zero to launching real products with logins, payments and AI features, plus the playbook to sell them. Get ahead while most people are still watching."
  },
  pro: {
    h: <>Become the <span className="lp-nowrap">AI builder</span> everyone needs</>,
    p: "Businesses want people who can turn ideas into working software with AI. Learn the full workflow, prove it with five live projects and a verifiable certificate, and become the person your team, clients and customers come to."
  },
};

export default function Hero() {
  const [k, setK] = useState<"idea" | "pro">("idea");
  const c = COPY[k];
  return (
    <section className="lp-hero">
      <div className="lp-wrap">
        <div className="lp-eyebrow">&gt; SELF-PACED · 11 MODULES · 5 REAL PROJECTS · CERTIFICATE</div>
        <div className="lp-switch" role="tablist" aria-label="Choose your goal">
          <button role="tab" aria-selected={k === "idea"} onClick={() => setK("idea")}>Launch my idea</button>
          <button role="tab" aria-selected={k === "pro"} onClick={() => setK("pro")}>Get certified</button>
        </div>
        <h1>{c.h}</h1>
        <p className="lp-lede">{c.p}</p>
        <div className="lp-ctas">
          <Link className="lp-btn lp-btn-white" href="/learn?enroll=1">Enroll now <span aria-hidden="true">→</span></Link>
          <Link className="lp-btn lp-btn-glass" href="/learn">Try Module 0 free</Link>
        </div>
        <ul className="lp-trust">
          <li>Your first live page in under an hour</li>
          <li>No experience needed</li>
          <li>{SITE.refundShort}</li>
        </ul>
      </div>
    </section>
  );
}
