import Link from "next/link";
import type { Metadata } from "next";
import LogoMark from "@/components/LogoMark";
import { SITE } from "@/lib/config";
import EmailStart from "@/components/EmailStart";
import TrustBlock from "@/components/TrustBlock";
import ReviewsBlock from "@/components/ReviewsBlock";
import TrustStrip from "@/components/TrustStrip";
import OfferCard from "@/components/OfferCard";
import ReviewTicker from "@/components/ReviewTicker";
import { SALE, saleActive } from "@/lib/sale";

// Ad landing page: one email field, then straight into the first free lesson.
export const revalidate = 300;

export const metadata: Metadata = {
  title: "Your free AI app-building lesson",
  description: "Learn to build real apps with AI. Start the first lesson free, no account needed.",
  alternates: { canonical: "/free" },
  robots: { index: false },
};

import { PROOF } from "@/lib/proof";
import { WORTH, WORTH_NOTE } from "@/lib/worth";

const BASE = "/learn?start=1&utm_source=ads&utm_medium=free";


export default async function Free({ searchParams }: { searchParams: Promise<{ p?: string }> }) {
  // Each poster's QR code adds ?p=<poster>; pass it on so analytics show which poster brought the visitor.
  const p = (await searchParams).p;
  const GO = p && /^[a-z0-9-]{1,24}$/.test(p) ? `${BASE}&utm_content=${p}` : BASE;
  return (
    <main className="stpage">
      <section className="st-hero fr-hero">
        <div className="st-top">
          <LogoMark size={30} />
          <span>AI Builder Academy</span>
        </div>
                <h1>Learn to build real apps with&nbsp;AI.</h1>
        <p className="st-sub">Get the first lesson free. It takes about 10 minutes, and by the end of the module your first page is live online. No coding experience needed.</p>
        <OfferCard from="/free" />
        <p className="offer-or">Not ready? Start the first lesson free:</p>
        <EmailStart go={GO} />
        <TrustStrip />
        <ul className="st-ticks">
          <li>Free first module</li>
          <li>Read on your phone now</li>
          <li>Build on a laptop later</li>
        </ul>
        <figure className="fr-shot">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/lessons/m04-budget-tracker.png" alt="A budget tracker app built in the course" width={900} height={562} />
          <figcaption>Project 1: a budget tracker you build and put online in Module 4.</figcaption>
        </figure>
      </section>

      <section className="st-worth" id="why">
        <h2>Businesses pay thousands for what you&apos;ll learn to build.</h2>
        <div className="st-worth-list">
          {WORTH.map(([n, t, src, href]) => (
            <div key={t}>
              <b>{n}</b>
              <span>{t}</span>
              <a href={href} target="_blank" rel="noopener noreferrer">Source: {src}</a>
            </div>
          ))}
          <div className="st-worth-you">
            <b>Free</b>
            <span>to start learning it. The full course is {SITE.foundingPrice}, one time.</span>
          </div>
        </div>
        <p>{WORTH_NOTE}</p>
      </section>

      <section className="st-block">
        <h2>One person can now build what used to take a team.</h2>
        <p>AI writes the code. You learn to direct it: plan the idea, build it step by step, test it, and put it online. These were built that way:</p>
        <div className="st-proof" role="list">
          {PROOF.map((p) => (
            <figure role="listitem" key={p.name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.img} alt={`${p.name}: ${p.what}`} loading="lazy" width={900} height={562} />
              <figcaption><b>{p.name}</b>{p.what}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="st-block">
        <h2>In the free module you&apos;ll</h2>
        <ol className="st-steps">
          <li><b>See what you&apos;ll build</b>Five real projects, then your own idea.</li>
          <li><b>Learn the build loop</b>The four steps behind every app made with AI.</li>
          <li><b>Publish a real web page</b>Your first page live on the internet, in under an hour.</li>
        </ol>
      </section>

      <section className="st-block st-price">
        <h2>If you love it, keep going at your pace.</h2>
        <div className="fr-plans">
          <div className="fr-plan">
            <b>Free</b><span>Module 0</span>
            <p>Your first page live online, and the build loop every project uses.</p>
          </div>
          <div className="fr-plan fr-plan-main">
            <b>{SITE.starterPrice}</b><span>Starter, one time</span>
            <p>Modules 1 and 2: how software works and your own AI build setup. Counts toward the full course.</p>
          </div>
          <div className="fr-plan">
            <b>{SITE.foundingPrice}</b><span>Full course, one time</span>
            <p>All 11 modules, 5 projects, your own capstone and a certificate. {saleActive() ? <>New Year price until {SALE.endsLabel}, then <s>{SITE.normalPrice}</s>.</> : <><s>{SITE.regularPrice}</s> after the first {SITE.foundingSeats} students.</>}</p>
          </div>
        </div>
        <p className="st-small">{SITE.refundShort}. Under 18? It works with GitHub Copilot instead. <Link href="/">See everything</Link></p>
      </section>

      <ReviewsBlock />

      <TrustBlock />

      <section className="st-block fr-faq">
        <h2>Questions people ask first</h2>
        <details><summary>I&apos;ve never written code. Is this for me?</summary><p>Yes. The course assumes no coding background. You learn to describe what you want, have AI write the code, then test and fix it, one short step at a time.</p></details>
        <details><summary>What do I need?</summary><p>A phone is enough to start the free lesson. To build the projects you&apos;ll want a Mac or Windows computer. Module 2 walks you through setting up every tool, step by step.</p></details>
        <details><summary>Is the first module really free?</summary><p>Yes. No card. Your email just saves your progress and gets you a sign-in link.</p></details>
        <details><summary>What if I get stuck?</summary><p>Every lesson has an AI tutor that knows what you&apos;re working on, and you can email us any time.</p></details>
        <details><summary>What if it isn&apos;t for me?</summary><p>{SITE.refundShort}. One click to unsubscribe from emails.</p></details>
      </section>

      <section className="st-block fr-final">
        <h2>Start your first lesson now.</h2>
        <p>About 10 minutes. Free.</p>
        <EmailStart go={GO} label="Start my free lesson" />
      </section>

      <ReviewTicker />
    </main>
  );
}
