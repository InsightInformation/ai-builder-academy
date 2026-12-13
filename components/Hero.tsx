"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE } from "@/lib/config";

const COPY = {
  idea: {
    h: <>Turn your idea into <span className="lp-nowrap">real software</span></>,
    p: "Learn to build, launch and sell software with AI, starting from zero. No coding background, no degree. Just short lessons, real projects and a method that works.",
  },
  pro: {
    h: <>Get certified as an <span className="lp-nowrap">AI software builder</span></>,
    p: "A structured, self-paced program that takes you from your first web page to secure, launched products. Every module is tested. Every certificate is earned.",
  },
};

export default function Hero() {
  const [k, setK] = useState<"idea" | "pro">("idea");
  const c = COPY[k];
  return (
    <section className="lp-hero">
      <div className="lp-wrap">
        <div className="lp-eyebrow">&gt; FOUNDING MEMBERS · {SITE.foundingPrice} · FIRST {SITE.foundingSeats} STUDENTS</div>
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
          <li>Self-paced, start today</li>
          <li>No experience needed</li>
          <li>{SITE.refundDays}-day money-back guarantee</li>
        </ul>
      </div>
    </section>
  );
}
