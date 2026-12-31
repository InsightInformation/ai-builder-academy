import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/config";

// Built for cold traffic from ads: say what it is in one line, make the free start the obvious next step,
// and show the kind of app they'll build.
export default function Hero() {
  return (
    <section className="lp-hero">
      <div className="lp-wrap">
        <h1>Launch your online business with AI in 30&nbsp;days.</h1>
        <p className="lp-lede">
          The 30-Day Business Launch: a step-by-step daily plan from your idea to your first customers, even with no coding background.
          Once you understand how to use AI, the potential is limitless. Start it as a side hustle or build it into your main work.
        </p>
        <div className="lp-ctas">
          <Link className="lp-btn lp-btn-white" href="/idea">Find your AI business, free <span aria-hidden="true">→</span></Link>
          <Link className="lp-btn lp-btn-glass" href="/learn">Start the free lesson</Link>
        </div>
        <ul className="lp-trust">
          <li>Free lesson, no card, no account needed to start</li>
          <li>AI Business Builder: {SITE.foundingPrice} once, lifetime access</li>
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
