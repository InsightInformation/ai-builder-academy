import type { Metadata } from "next";
import LogoMark from "@/components/LogoMark";
import IdeaFinder from "@/components/IdeaFinder";

export const metadata: Metadata = {
  title: "Find your AI business: 3 ideas and a 30-day plan, free",
  description: "Answer 4 quick questions and get 3 online business ideas you could build with AI, plus a 30-day launch plan. Free.",
  alternates: { canonical: "/idea" },
};

// Free "Find your AI business" tool: the entry point for business-angle ads.
export default function IdeaPage() {
  return (
    <main className="stpage">
      <section className="st-block if-hero">
        <div className="if-top"><LogoMark size={28} /><span>AI Business Builder</span></div>
        <h1>Find the business you could build with AI.</h1>
        <p className="st-sub">Answer 4 quick questions. Get 3 online business ideas that fit you, and a 30-day plan to launch the first one. Once you understand how to use AI, the potential is limitless.</p>
        <IdeaFinder />
      </section>
    </main>
  );
}
