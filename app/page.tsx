import Link from "next/link";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Certificate from "@/components/Certificate";
import Footer from "@/components/Footer";
import Faq from "@/components/Faq";
import StickyCta from "@/components/StickyCta";
import M from "@/lib/content";
import { SITE } from "@/lib/config";

const STATS = [
  ["44", "Short lessons, each with step-by-step screenshots"],
  ["5", "Live projects you build and publish"],
  ["11", "Unit tests, 75% to advance"],
  ["6", "Weeks to finish at about 5 hours a week, self-paced"],
];

const COMPARE: [string, string, string][] = [
  ["Building", "Hire a developer or spend years learning to code", "Describe what you want; AI writes it; you test and ship the same day"],
  ["Your ideas", "Stay in a notes app", "Become live products with a link you can share"],
  ["Accounts & data", "Feels impossible", "Logins, a database and private user data, set up in an afternoon"],
  ["Payments", "Someone else's job", "Stripe checkout that unlocks access the right way"],
  ["When it breaks", "Stuck, start over", "Read the error, run the debug loop, fix it calmly"],
  ["Launching", "Hope people find it", "Pricing, a landing page and your first 10 users"],
  ["Proof", "Nothing to show", "5 live projects and a verifiable certificate"],
];

const DOUBTS: [string, string][] = [
  ["“I'm not a tech person.”", "You don't need to be. Lesson one explains software in plain English, and you publish a real page in your first hour."],
  ["“I've never written code.”", "Good. You'll learn to direct AI to write it, then test and fix it. That's the skill that matters now."],
  ["“I don't have much time.”", "Lessons take 10 to 15 minutes. About 5 hours a week gets you through in six weeks."],
  ["“What if I get stuck?”", "Every lesson has screenshots and starter files, every module a walkthrough video, and every test can be retaken."],
];

export default function Home() {
  return (
    <div className="lp">
      <div className="lp-announce">
        <span className="lp-tag">FOUNDING MEMBERS</span>
        <span className="lp-mono">&gt; {SITE.foundingPrice} instead of {SITE.regularPrice} for the first {SITE.foundingSeats} students.</span>
        <Link href="/learn?enroll=1" className="lp-announce-cta">Claim the founding price</Link>
      </div>
      <Header />
      <Hero />

      <section className="lp-section">
        <div className="lp-wrap">
          <div className="lp-stats">
            {STATS.map(([n, t]) => (
              <div key={t}><b>{n}</b><span>{t}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-section">
        <div className="lp-wrap">
          <div className="lp-eyebrow dark">&gt; WHY NOW</div>
          <h2 className="lp-h2">AI changed who gets to build software.<br /><span className="lp-mute">Most people haven&apos;t noticed yet.</span></h2>
          <div className="lp-compare" role="table" aria-label="Before and after the course">
            <div className="lp-crow lp-chead" role="row">
              <div role="columnheader" />
              <div role="columnheader"><span className="lp-mono">BEFORE</span></div>
              <div role="columnheader" className="lp-cnew"><span className="lp-mono">AI BUILDER</span> <span className="lp-chip">WEEK 6</span></div>
            </div>
            {COMPARE.map(([k, a, b], i) => (
              <div className="lp-crow" role="row" key={k}>
                <div role="cell" className="lp-ck"><span className="lp-mono">{String(i + 1).padStart(2, "0")}</span>{k}</div>
                <div role="cell">{a}</div>
                <div role="cell" className="lp-cnew">{b}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-section lp-soft">
        <div className="lp-wrap">
          <div className="lp-eyebrow dark">&gt; WHAT YOU&apos;LL BUILD</div>
          <h2 className="lp-h2">Five real projects.<br /><span className="lp-mute">Then your own idea, launched.</span></h2>
          <div className="lp-projects">
            {[
              ["01", "Your first live page", "A landing page for your idea, on the internet in under an hour.", "Module 0"],
              ["02", "A personal tool", "Built from a spec, deployed with automatic updates.", "Module 4"],
              ["03", "An app with accounts", "Sign-up, login and a real database with private user data.", "Module 5"],
              ["04", "An app that takes payments", "Stripe checkout that unlocks paid features safely.", "Module 7"],
              ["05", "An AI-powered tool", "AI features plus automations that run while you sleep.", "Module 8"],
              ["★", "Capstone: your idea", "A launched product with pricing and your first sign-ups.", "Module 10"],
            ].map(([n, t, d, m]) => (
              <div className={`lp-project ${n === "★" ? "star" : ""}`} key={t}>
                <span className="lp-mono">{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
                <span className="lp-mono lp-pm">{m}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-section" id="curriculum">
        <div className="lp-wrap lp-split">
          <div className="lp-sticky">
            <div className="lp-eyebrow dark">&gt; CURRICULUM</div>
            <h2 className="lp-h2">Eleven modules.<br /><span className="lp-mute">Idea to income.</span></h2>
            <p className="lp-body">Every module mixes short lessons with knowledge checks, then closes with a unit test. Score 75% to unlock the next one.</p>
            <Link className="lp-btn lp-btn-dark" href="/learn">Start Module 0 free <span aria-hidden="true">→</span></Link>
          </div>
          <ol className="lp-modules">
            {M.map((m, i) => (
              <li key={m.t}>
                <span className="lp-mono">{String(i).padStart(2, "0")}</span>
                <div><h3>{m.t}{i === 0 && <span className="lp-chip">FREE</span>}</h3><p>{m.s}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="lp-section lp-soft">
        <div className="lp-wrap">
          <div className="lp-eyebrow dark">&gt; MADE FOR BEGINNERS</div>
          <h2 className="lp-h2">If you can write a clear email,<br /><span className="lp-mute">you can learn to build with AI.</span></h2>
          <div className="lp-doubts">
            {DOUBTS.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}
          </div>
        </div>
      </section>

      <section className="lp-section" id="pricing">
        <div className="lp-wrap">
          <div className="lp-price">
            <div>
              <div className="lp-eyebrow dark">&gt; FOUNDING MEMBER PRICE</div>
              <h2 className="lp-h2">Everything, one payment.</h2>
              <div className="lp-amount"><s>{SITE.regularPrice}</s><b>{SITE.foundingPrice}</b><span>one time</span></div>
              <p className="lp-body">For the first {SITE.foundingSeats} students. Lifetime access, including future updates.</p>
              <div className="lp-ctas">
                <Link className="lp-btn lp-btn-red" href="/learn?enroll=1">Enroll now <span aria-hidden="true">→</span></Link>
                <Link className="lp-btn lp-btn-line" href="/learn">Try Module 0 free</Link>
              </div>
              <p className="lp-small">{SITE.refundDays}-day money-back guarantee · Secure checkout by Stripe · <Link href="/refunds">Refund policy</Link></p>
              <div className="lp-starter">
                <div>
                  <b>Not ready for everything? Start with {SITE.starterPrice}.</b>
                  <span>Starter unlocks Modules 1–2. Upgrade anytime for {SITE.upgradePrice}; your {SITE.starterPrice} counts toward the full price.</span>
                </div>
                <Link className="lp-btn lp-btn-line" href="/learn?enroll=starter">Start for {SITE.starterPrice}</Link>
              </div>
            </div>
            <ul className="lp-incl">
              {["All 11 modules and 44 lessons", "Step-by-step screenshots on every lesson", "A walkthrough video in every module", "5 projects with starter and finished code", "Knowledge checks and server-graded unit tests", "Verifiable certificate of completion", "Prompt templates, checklists and cheat sheets", "Lifetime access and updates"].map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="lp-section lp-soft">
        <div className="lp-wrap lp-certrow">
          <div>
            <div className="lp-eyebrow dark">&gt; CERTIFICATE</div>
            <h2 className="lp-h2">Finish with proof<br /><span className="lp-mute">anyone can verify.</span></h2>
            <p className="lp-body">Pass all eleven unit tests and the academy issues your certificate with a unique ID. Add it to LinkedIn or share the verification link.</p>
          </div>
          <div>
            <Certificate name="Jordan Rivera" id="AIB-0000000000" />
            <p className="lp-small" style={{ marginTop: 8 }}>Sample certificate.</p>
          </div>
        </div>
      </section>

      <Faq />

      <section className="lp-final">
        <div className="lp-wrap">
          <h2>Your idea won&apos;t build itself.<br />Start today.</h2>
          <div className="lp-ctas" style={{ justifyContent: "center" }}>
            <Link className="lp-btn lp-btn-white" href="/learn?enroll=1">Enroll for {SITE.foundingPrice} <span aria-hidden="true">→</span></Link>
            <Link className="lp-btn lp-btn-glass" href="/learn">Try Module 0 free</Link>
          </div>
        </div>
      </section>

      <Footer />
      <StickyCta />
    </div>
  );
}
