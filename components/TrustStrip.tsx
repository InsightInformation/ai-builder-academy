import Link from "next/link";

// Small, checkable trust facts shown next to buy buttons.
export default function TrustStrip() {
  return (
    <ul className="tstrip">
      <li><span aria-hidden>🔒</span> Secure checkout by Stripe</li>
      <li><span aria-hidden>↩</span> <Link href="/refunds">30-day money-back guarantee</Link></li>
      <li><span aria-hidden>✉</span> Real support: <a href="mailto:hello@aibuilderacademy.app">hello@aibuilderacademy.app</a></li>
      <li><span aria-hidden>✓</span> Certificates anyone can verify online</li>
    </ul>
  );
}
