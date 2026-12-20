import Link from "next/link";
import { SITE } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="band foot">
      <div className="wrap">
        <nav className="footnav" aria-label="Footer">
          <Link href="/#curriculum">Curriculum</Link>
          <Link href="/#pricing">Pricing</Link>
          <Link href="/guides">Free guides</Link>
          <Link href="/about">About</Link>
          <Link href="/gift">Give as a gift</Link>
          <Link href="/schools">For schools</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/refunds">Refund policy</Link>
          <Link href="/work">AI for Your Job ($15)</Link>
          <Link href="/refer">Earn 25% sharing</Link>
          <Link href="/review">Leave a review</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/privacy">Privacy</Link>
          <a href="https://www.youtube.com/@aibuilderacademyapp" target="_blank" rel="noopener">YouTube</a>
        </nav>
        <p><strong style={{ color: "var(--ink)" }}>{SITE.name}</strong> · Self-paced course in AI-assisted software development · {SITE.contactEmail}</p>
        <p>
          The academy certificate is a certificate of completion issued by the academy. It is not an accredited degree or a license.
          Results depend on your effort; no income or job outcome is promised. {SITE.name} is independent and is not affiliated with, endorsed by or sponsored by any university, accrediting body, or the companies whose tools are taught (including Anthropic, OpenAI, Google, Microsoft, Vercel, Supabase or Stripe). All trademarks belong to their owners.
        </p>
      </div>
    </footer>
  );
}
