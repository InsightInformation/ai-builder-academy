import LogoMark from "@/components/LogoMark";
import EmailStart from "@/components/EmailStart";
import ReviewsBlock from "@/components/ReviewsBlock";
import TrustStrip from "@/components/TrustStrip";
import OfferCard from "@/components/OfferCard";
import ReviewTicker from "@/components/ReviewTicker";
import Showcase from "@/components/Showcase";
import { SITE } from "@/lib/config";
import { SALE, saleActive } from "@/lib/sale";
import { WORTH, WORTH_NOTE } from "@/lib/worth";

// Short, confident ad landing page shared by /startup and /free.
// Capability and market-price claims only: no promise of what any buyer will earn.
export default function ConfidentLanding({ h1, sub, from, go, regional }: { h1: React.ReactNode; sub: string; from: string; go: string; regional?: { name: string; price: string } }) {
  const sale = !regional && saleActive();
  const price = regional ? regional.price : sale ? SALE.full : SITE.foundingPrice;
  return (
    <main className="stpage">
      <section className="st-hero fr-hero">
        <div className="st-top"><LogoMark size={30} /><span>AI Business Builder</span></div>
        <h1>{h1}</h1>
        <p className="st-sub">{sub}</p>
        <OfferCard from={from} regional={regional} />
        <p className="offer-or">Not sure what to build? <a href="/idea">Find your AI business free</a>, or start the first lesson free:</p>
        <EmailStart go={go} />
        <ul className="st-ticks"><li>Build your first app in 5 minutes</li><li>No coding experience needed</li><li>30-day money-back guarantee</li></ul>
      </section>

      <Showcase />

      <section className="st-block">
        <h2>An opportunity unlike anything before.</h2>
        <p>AI has changed who gets to build a business. What used to take a team and months now takes one person who knows how to use AI. We teach you how, from idea to customers:</p>
        <ul className="st-path">
          <li><b>Idea</b><span>Pick something people will pay for, and test it before you build.</span></li>
          <li><b>Build</b><span>Websites and apps with logins and a database. You describe it, AI writes the code, the lessons show you how to check it.</span></li>
          <li><b>Payments</b><span>Take real payments with Stripe: deposits, one-time sales and subscriptions.</span></li>
          <li><b>Launch</b><span>Put it online on your own domain, secure and ready for customers.</span></li>
          <li><b>Customers</b><span>Package an offer, find your first clients or users, price it, and run it like a business.</span></li>
        </ul>
      </section>

      <section className="st-block">
        <h2>An investment in your business.</h2>
        <p>Learn the skills that create real earning opportunities: websites, apps and businesses people pay for. {price} once{sale ? `, until ${SALE.endsLabel}` : ""} for a skill you&apos;ll use for years. We teach you how to build it and what it takes to run it. What you build is your opportunity: a side hustle, your main work, or the business you&apos;ve always wanted. The new business module walks you through packaging an offer, finding clients, pricing, taking deposits and repeat work.</p>
        <ul className="st-ticks"><li>12 modules, 5 real projects</li><li>An AI tutor on every lesson</li><li>A lesson built around your idea</li></ul>
      </section>

      <section className="st-worth">
        <h2>This is a skill people pay real money for.</h2>
        <div className="st-worth-list">
          {WORTH.map(([n, t, src, href]) => (
            <div key={t}><b>{n}</b><span>{t}</span><a href={href} target="_blank" rel="noopener noreferrer">Source: {src}</a></div>
          ))}
          <div className="st-worth-you"><b>{price}</b><span>to learn it yourself{sale ? `, until ${SALE.endsLabel}` : ""}. One time, lifetime access.</span></div>
        </div>
        <p>{WORTH_NOTE}</p>
      </section>

      <ReviewsBlock />

      <section className="st-block">
        <h2>Zero risk.</h2>
        <p>Try the whole course. If it&apos;s not for you, email us within 30 days and you get every cent back. No questions asked.</p>
        <TrustStrip />
      </section>

      <section className="st-block fr-faq">
        <h2>Quick answers</h2>
        <details><summary>I&apos;ve never coded. Can I really do this?</summary><p>Yes. That&apos;s exactly who it&apos;s for. You describe what you want, AI writes the code, and each short lesson shows you how to check it and fix it.</p></details>
        <details><summary>What do I need?</summary><p>Your phone is enough to start today. To build the projects you&apos;ll use a Mac or Windows computer, and the course walks you through every tool. From Module 2 you can use a paid AI tool (Claude, about $20 a month) or a free one (GitHub Copilot Free); the course shows both.</p></details>
        <details><summary>Will this teach me the business side?</summary><p>Yes. Module 11 covers choosing a business model, packaging an offer, finding your first clients, pricing, proposals, deposits, delivery and repeat work. Pro adds playbooks, templates and starter apps. We teach the skills; we don&apos;t promise earnings.</p></details>
        <details><summary>What if I get stuck?</summary><p>Every lesson has an AI tutor that knows what you&apos;re working on, and you can email us any time.</p></details>
      </section>

      <section className="st-block">
        <h2>You can do this. Start today.</h2>
        <OfferCard from={from} regional={regional} />
        <p className="offer-or">Or start the first lesson free:</p>
        <EmailStart go={go} label="Start my free lesson" />
        <p className="sk-fine">We teach skills and provide templates. Results depend on your effort and your market; we don&apos;t guarantee earnings.</p>
      </section>
      <ReviewTicker />
    </main>
  );
}
