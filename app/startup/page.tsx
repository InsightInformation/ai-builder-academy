import type { Metadata } from "next";
import LogoMark from "@/components/LogoMark";
import EmailStart from "@/components/EmailStart";
import TrustBlock from "@/components/TrustBlock";
import ReviewsBlock from "@/components/ReviewsBlock";
import TrustStrip from "@/components/TrustStrip";
import OfferCard from "@/components/OfferCard";
import ReviewTicker from "@/components/ReviewTicker";
import { SITE } from "@/lib/config";
import { SALE, saleActive } from "@/lib/sale";

// Ad landing page for the "startup toolkit" angle: build and launch your own product.
// Capability claims only (what you'll be able to do). No income or earnings promises.
export const revalidate = 300;

export const metadata: Metadata = {
  title: "Build and launch your own business with AI",
  description: "The startup toolkit for people with an idea and no coding background: build the product with AI, take payments, launch it and find your first users.",
  alternates: { canonical: "/startup" },
  robots: { index: false },
};

const GO = "/learn?start=1&utm_source=ads&utm_medium=startup";

const KIT: [string, string][] = [
  ["Find an idea worth building", "Score ideas on what predicts people will pay, and test them with real conversations before you build anything."],
  ["Build it yourself with AI", "Describe what you want, have AI write the code, then test and fix it. No developer, no co-founder needed."],
  ["Take real payments", "Bookings, checkout and payments, built into your own app."],
  ["Launch it online", "A real web address, live for anyone to use, and the security checks to do before real customers show up."],
  ["Get your first users", "A step-by-step plan to reach your first 10 users and learn what they'll pay for."],
];

export default function Startup() {
  const price = saleActive() ? SALE.full : SITE.foundingPrice;
  return (
    <main className="stpage">
      <section className="st-hero fr-hero">
        <div className="st-top"><LogoMark size={30} /><span>AI Builder Academy</span></div>
        <h1>Your idea. Your product. Your&nbsp;business.</h1>
        <p className="st-sub">
          The people starting businesses now aren&apos;t waiting for a developer or a big budget. They build the product themselves with AI.
          This is the toolkit to do it: from idea, to working app, to launched business with paying customers in mind.
        </p>
        <OfferCard from="/startup" />
        <p className="offer-or">Not ready? Start the first lesson free:</p>
        <EmailStart go={GO} />
        <TrustStrip />
        <ul className="st-ticks"><li>First lesson free</li><li>No coding background</li><li>30-day money-back guarantee</li></ul>
      </section>

      <section className="st-block">
        <h2>Everything you need to go from idea to launch</h2>
        <div className="sk-list">
          {KIT.map(([t, d]) => (
            <div key={t} className="sk-item"><b>{t}</b><p>{d}</p></div>
          ))}
        </div>
      </section>

      <section className="st-block sk-cost">
        <h2>Building a product used to take a team.</h2>
        <p>Hiring a developer to build even a simple app can cost thousands. A coding bootcamp averages about $14,000 (Course Report). Now one person with the right tools can build it.</p>
        <p><strong>This course: {price}{saleActive() ? `, New Year price until ${SALE.endsLabel}` : ""}.</strong> Self-paced, with an AI tutor in every lesson.</p>
      </section>

      <ReviewsBlock />

      <TrustBlock />

      <section className="st-block fr-final">
        <h2>Start building yours today.</h2>
        <p className="st-sub">Your first lesson is free. Put in your email and start now.</p>
        <EmailStart go={GO} />
        <p className="sk-fine">We teach the skills and the process. What you build and how it does is up to you, and results vary.</p>
      </section>
      <ReviewTicker />
    </main>
  );
}
