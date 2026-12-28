import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/config";

// Built for cold traffic from ads: say what it is in one line, make the free start the obvious next step,
// and show the kind of app they'll build.
export default function Hero() {
  return (
    <section className="lp-hero">
      <div className="lp-wrap">
        <h1>Build a real online business with AI.</h1>
        <p className="lp-lede">
          Once you understand how to use AI, the potential is limitless. This opportunity is unlike anything before:
          we teach you how to use AI to build businesses, step by step, even with no coding background. Start it as a side hustle or build it into your main work.
        </p>
        <div className="lp-ctas">
          <Link className="lp-btn lp-btn-white" href="/learn">Start the free lesson <span aria-hidden="true">→</span></Link>
          <Link className="lp-btn lp-btn-glass" href="/learn?enroll=starter">Start for {SITE.starterPrice}</Link>
        </div>
        <ul className="lp-trust">
          <li>Free lesson, no card, no account needed to start</li>
          <li>{SITE.starterPrice} unlocks Modules 1–2; full course {SITE.foundingPrice}</li>
          <li>{SITE.refundShort}</li>
        </ul>
        <figure className="lp-hero-shot">
          <Image src="/lessons/m04-budget-tracker.png" alt="A budget tracker app with income, spending by category and a transaction list" width={1800} height={1334} priority sizes="(max-width: 800px) 100vw, 760px" />
          <figcaption>Project 1: a budget tracker you build and put online in Module 4.</figcaption>
        </figure>
      </div>
    </section>
  );
}
