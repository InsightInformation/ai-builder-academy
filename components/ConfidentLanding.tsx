import LogoMark from "@/components/LogoMark";
import EmailStart from "@/components/EmailStart";
import ReviewsBlock from "@/components/ReviewsBlock";
import TrustStrip from "@/components/TrustStrip";
import OfferCard from "@/components/OfferCard";
import ReviewTicker from "@/components/ReviewTicker";
import { SITE } from "@/lib/config";
import { SALE, saleActive } from "@/lib/sale";
import { WORTH, WORTH_NOTE } from "@/lib/worth";

// Short, confident ad landing page shared by /startup and /free.
// Capability and market-price claims only: no promise of what any buyer will earn.
export default function ConfidentLanding({ h1, sub, from, go }: { h1: React.ReactNode; sub: string; from: string; go: string }) {
  const price = saleActive() ? SALE.full : SITE.foundingPrice;
  return (
    <main className="stpage">
      <section className="st-hero fr-hero">
        <div className="st-top"><LogoMark size={30} /><span>AI Builder Academy</span></div>
        <h1>{h1}</h1>
        <p className="st-sub">{sub}</p>
        <OfferCard from={from} />
        <p className="offer-or">Or start the first lesson free:</p>
        <EmailStart go={go} />
        <ul className="st-ticks"><li>Build your first app in 5 minutes</li><li>No coding experience needed</li><li>30-day money-back guarantee</li></ul>
      </section>

      <section className="st-block">
        <h2>It&apos;s simpler than you think.</h2>
        <ol className="st-steps">
          <li><b>Describe it</b>Tell AI what you want, in plain English.</li>
          <li><b>Build it</b>Short lessons show you exactly what to do. The AI tutor jumps in whenever you&apos;re stuck.</li>
          <li><b>Launch it</b>Put it online, take real payments, and start selling.</li>
        </ol>
      </section>

      <section className="st-block">
        <h2>What you&apos;ll have</h2>
        <ol className="st-steps">
          <li><b>Today</b>A working app you built in 5 minutes, and your first page live on the internet.</li>
          <li><b>Next</b>Your own app, with user accounts and a database.</li>
          <li><b>Then</b>An app that takes real payments with Stripe.</li>
          <li><b>Finally</b>Your own product, launched and ready to sell. Plus a lesson built around your idea, and a certificate anyone can verify.</li>
        </ol>
      </section>

      <section className="st-worth">
        <h2>This is a skill people pay real money for.</h2>
        <div className="st-worth-list">
          {WORTH.map(([n, t, src, href]) => (
            <div key={t}><b>{n}</b><span>{t}</span><a href={href} target="_blank" rel="noopener noreferrer">Source: {src}</a></div>
          ))}
          <div className="st-worth-you"><b>{price}</b><span>to learn it yourself{saleActive() ? `, until ${SALE.endsLabel}` : ""}. One time, lifetime access.</span></div>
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
        <details><summary>What do I need?</summary><p>Your phone is enough to start today. To build the projects you&apos;ll use a Mac or Windows computer, and the course walks you through every tool.</p></details>
        <details><summary>What if I get stuck?</summary><p>Every lesson has an AI tutor that knows what you&apos;re working on, and you can email us any time.</p></details>
      </section>

      <section className="st-block">
        <h2>You can do this. Start today.</h2>
        <OfferCard from={from} />
        <p className="offer-or">Or start the first lesson free:</p>
        <EmailStart go={go} label="Start my free lesson" />
        <p className="sk-fine">We teach the skills and the process. What you build and how it does is up to you, and results vary.</p>
      </section>
      <ReviewTicker />
    </main>
  );
}
