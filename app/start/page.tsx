import Link from "next/link";
import type { Metadata } from "next";
import LogoMark from "@/components/LogoMark";
import { SITE } from "@/lib/config";
import StartBar from "@/components/StartBar";

// Poster / QR landing page: one screen, one tap into the first free lesson.
export const metadata: Metadata = {
  title: "Start free",
  description: "Learn to build real apps with AI. Start the first lesson free, no account needed.",
  alternates: { canonical: "/start" },
};

import { PROOF } from "@/lib/proof";
import { WORTH, WORTH_NOTE } from "@/lib/worth";

const BASE = "/learn?start=1&utm_source=poster&utm_medium=qr";


export default async function Start({ searchParams }: { searchParams: Promise<{ p?: string }> }) {
  // Each poster's QR code adds ?p=<poster>; pass it on so analytics show which poster brought the visitor.
  const p = (await searchParams).p;
  const GO = p && /^[a-z0-9-]{1,24}$/.test(p) ? `${BASE}&utm_content=${p}` : BASE;
  return (
    <main className="stpage">
      <section className="st-hero">
        <div className="st-top">
          <LogoMark size={30} />
          <span>AI Builder Academy</span>
        </div>
        <p className="st-kicker">You scanned it. Good instinct.</p>
        <h1>Build a real online business with&nbsp;AI.</h1>
        <p className="st-sub">Your first lesson is free and takes about 10 minutes. No coding experience, no account, no card.</p>
        <Link className="st-go" href={GO}>Start my free lesson</Link>
        <ul className="st-ticks">
          <li>Free first module</li>
          <li>Read on your phone now</li>
          <li>Build on a laptop later</li>
        </ul>
        <a className="st-more" href="#why">What is this?</a>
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
        <Link className="st-go st-go-2" href={GO}>Start my free lesson</Link>
      </section>

      <section className="st-block st-price">
        <h2>If you love it, keep going.</h2>
        <p>The full academy is 12 modules, 5 real projects and a certificate of completion you can share.</p>
        <div className="st-amount"><s>{SITE.regularPrice}</s><b>{SITE.foundingPrice}</b><span>one time, founding price for the first {SITE.foundingSeats} students</span></div>
        <p className="st-small">{SITE.refundShort}. Under 18? It works with GitHub Copilot instead. <Link href="/">See everything</Link></p>
      </section>

      <StartBar href={GO} />
    </main>
  );
}
