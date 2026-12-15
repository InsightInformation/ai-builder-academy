import JsonLd from "@/components/JsonLd";
import Link from "next/link";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Certificate from "@/components/Certificate";
import Footer from "@/components/Footer";
import Faq from "@/components/Faq";
import { QA } from "@/lib/faq";
import { PROOF } from "@/lib/proof";
import StickyCta from "@/components/StickyCta";
import M from "@/lib/content";
import { SITE } from "@/lib/config";

const STATS = [
  ["44", "Short lessons, each with clear step-by-step instructions"],
  ["5", "Live projects you build and publish"],
  ["11", "Unit tests, 80% to advance"],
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

const WAYS: [string, string, string][] = [
  ["Launch your own product", "Turn an idea into an app with accounts and subscriptions. Module 7 wires up Stripe so you can charge from day one.", "YOUR PRODUCT"],
  ["Build for local businesses", "Booking pages, client portals and automations are things small businesses pay for. You'll know how to build all three.", "CLIENT WORK"],
  ["Freelance AI builds", "Take on build projects and deliver in days instead of months, with a portfolio of five live apps to show.", "FREELANCE"],
  ["Get ahead at work", "Automate the busy work, build internal tools, and become the person on your team who makes AI actually useful.", "CAREER"],
  ["Test ideas fast", "Ship a working version over a weekend and see if people want it, instead of guessing for months.", "SPEED"],
  ["Add AI to anything", "Put AI features inside your own apps, the kind of feature people now expect and pay more for.", "AI FEATURES"],
];

const DOUBTS: [string, string][] = [
  ["“I'm not a tech person.”", "You don't need to be. Lesson one explains software in plain English, and you publish a real page in your first hour."],
  ["“I've never written code.”", "Good. You'll learn to direct AI to write it, then test and fix it. That's the skill that matters now."],
  ["“I don't have much time.”", "Lessons take 10 to 15 minutes. About 5 hours a week gets you through in six weeks."],
  ["“What if I get stuck?”", "Every lesson has step-by-step instructions, the build projects come with starter and finished code, an AI tutor answers questions inside the course, and every test can be retaken."],
];

const WORTH: [string, string, string, string][] = [
  ["$1,500–$8,000", "Typical price of a basic website for a small business", "Fiverr cost guide, 2025", "https://www.fiverr.com/resources/costs/website-development"],
  ["$10,000–$49,999", "Typical price of a custom software project reviewed on Clutch", "Clutch pricing guide, 2026", "https://clutch.co/developers/pricing"],
  ["$92,650", "Median yearly pay for U.S. web developers", "U.S. Bureau of Labor Statistics, May 2025", "https://www.bls.gov/ooh/computer-and-information-technology/web-developers.htm"],
];

export default function Home() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Course",
        name: "AI Builder Academy",
        description: "Learn to build and launch real software with AI, step by step. 11 modules from your first live page to a launched product. No coding background needed.",
        url: "https://www.aibuilderacademy.app",
        inLanguage: "en",
        educationalLevel: "Beginner",
        teaches: ["Building web apps with AI coding tools", "Deploying websites and apps", "Databases and user accounts", "Taking payments with Stripe", "App security basics"],
        provider: { "@type": "Organization", name: "AI Builder Academy", url: "https://www.aibuilderacademy.app" },
        offers: [
          { "@type": "Offer", category: "Free", price: 0, priceCurrency: "USD", name: "Module 0 (free preview)", url: "https://www.aibuilderacademy.app/start" },
          { "@type": "Offer", category: "Paid", price: 20, priceCurrency: "USD", name: "Starter (Modules 1-2)" },
          { "@type": "Offer", category: "Paid", price: 97, priceCurrency: "USD", name: "Full academy" },
        ],
        hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", courseWorkload: "PT30H" },
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: QA.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      }} />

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

      <section className="lp-section lp-worthband">
        <div className="lp-wrap">
          <div className="lp-eyebrow">&gt; WHAT THIS SKILL IS WORTH</div>
          <h2 className="lp-h2">Businesses pay thousands for what you&apos;ll learn to build.</h2>
          <div className="lp-worth">
            {WORTH.map(([n, t, src, href]) => (
              <div key={t}>
                <b>{n}</b>
                <span>{t}</span>
                <a href={href} target="_blank" rel="noopener noreferrer">Source: {src}</a>
              </div>
            ))}
            <div className="lp-worth-you">
              <b>{SITE.foundingPrice}</b>
              <span>Learn to build it yourself. The full course, one time.</span>
              <Link href="/start">Start the free module first</Link>
            </div>
          </div>
          <p className="lp-small">Market prices for this kind of work, not a prediction of what you will earn. Results depend on your skills, your clients and your effort.</p>
        </div>
      </section>

      <section className="lp-section">
        <div className="lp-wrap">
          <div className="lp-eyebrow dark">&gt; WHY NOW</div>
          <h2 className="lp-h2">AI changed who gets to build software.<br /><span className="lp-mute">The people who learn it now get ahead.</span></h2>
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
              ["★", "Capstone: your idea", "Your own product, live, with pricing, checkout and a plan for your first customers.", "Module 10"],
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
            <h2 className="lp-h2">Eleven modules.<br /><span className="lp-mute">From idea to launched product.</span></h2>
            <p className="lp-body">Every module mixes short lessons with knowledge checks, then closes with a unit test. Score 80% to unlock the next one.</p>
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

      <section className="lp-section">
        <div className="lp-wrap">
          <div className="lp-eyebrow dark">&gt; WHAT THIS SKILL OPENS UP</div>
          <h2 className="lp-h2">One skill.<br /><span className="lp-mute">Many ways to get paid.</span></h2>
          <div className="lp-ways">
            {WAYS.map(([t, d, m]) => (
              <div key={t}><span className="lp-mono">{m}</span><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
          <p className="lp-small" style={{ marginTop: 18 }}>Everything you build is yours to sell. Results depend on your idea, effort and market; we teach the skills and the playbook, not a guaranteed income.</p>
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

      <section className="lp-section">
        <div className="lp-wrap">
          <div className="lp-eyebrow dark">&gt; WHO BUILT THIS</div>
          <h2 className="lp-h2">Taught by someone who ships.<br /><span className="lp-mute">These are live products, built with AI.</span></h2>
          <p className="lp-body">The method in this course is the one used to build each of these. You learn the same steps, in the same order.</p>
          <div className="lp-proof" role="list">
            {PROOF.map((x) => (
              <figure key={x.name} role="listitem">
                <img src={x.img} alt={`Screenshot of ${x.name}`} loading="lazy" />
                <figcaption><b>{x.name}</b><span>{x.what}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-section" id="pricing">
        <div className="lp-wrap">
          <div className="lp-price">
            <div>
              <div className="lp-eyebrow dark">&gt; FOUNDING MEMBER PRICE</div>
              <h2 className="lp-h2">Everything you need to build and sell software.</h2>
              <div className="lp-amount"><s>{SITE.regularPrice}</s><b>{SITE.foundingPrice}</b><span>one time</span></div>
              <p className="lp-body">For the first {SITE.foundingSeats} students. Lifetime access, including future updates.</p>
              <div className="lp-ctas">
                <Link className="lp-btn lp-btn-red" href="/learn?enroll=1">Enroll now <span aria-hidden="true">→</span></Link>
                <Link className="lp-btn lp-btn-line" href="/learn">Try Module 0 free</Link>
              </div>
              <p className="lp-small">{SITE.refundShort} · Secure checkout by Stripe · Prices in USD; sales tax added at checkout where required · <Link href="/refunds">Refund policy</Link> · <Link href="/gift">Give it as a gift</Link></p>
              <p className="lp-small"><b>Buying for your teen (13–17)?</b> <Link href="/gift?for=teen">Buy it as a gift</Link>: you pay, and they unlock it on their own account.</p>
              <div className="lp-starter">
                <div>
                  <b>Not ready for everything? Start with {SITE.starterPrice}.</b>
                  <span>Starter unlocks Modules 1–2. Upgrade anytime for {SITE.upgradePrice}; your {SITE.starterPrice} counts toward the full price.</span>
                </div>
                <Link className="lp-btn lp-btn-line" href="/learn?enroll=starter">Start for {SITE.starterPrice}</Link>
              </div>
            </div>
            <ul className="lp-incl">
              {["All 11 modules and 44 lessons", "Step-by-step instructions on every lesson", "A built-in AI tutor for when you get stuck", "Starter and finished code for 4 build projects, plus a debugging lab", "Knowledge checks and server-graded unit tests", "Verifiable certificate of completion", "Prompt templates, checklists and cheat sheets", "Lifetime access and updates"].map((x) => <li key={x}>{x}</li>)}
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
          <h2>Six weeks from now, your idea is live.<br />Or it&apos;s still in your notes app.</h2>
          <div className="lp-ctas" style={{ justifyContent: "center" }}>
            <Link className="lp-btn lp-btn-white" href="/learn?enroll=1">Enroll for {SITE.foundingPrice} <span aria-hidden="true">→</span></Link>
            <Link className="lp-btn lp-btn-glass" href="/learn">Try Module 0 free</Link>
          </div>
        </div>
      </section>

      <Footer />
      <StickyCta />
    </div>
    </>
  );
}
