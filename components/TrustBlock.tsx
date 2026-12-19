import { SITE } from "@/lib/config";
import { saleActive, SALE } from "@/lib/sale";

// Real, checkable facts about the course. No invented reviews or numbers.
export default function TrustBlock() {
  const facts = [
    ["11", "modules, from your first web page to launching your own product"],
    ["44", "short lessons, each with a check question"],
    ["5", "real projects, including a booking site that takes payments"],
    ["110", "unit-test questions so you know you've actually got it"],
  ];
  return (
    <section className="st-block tb">
      <h2>What you get, exactly</h2>
      <div className="tb-grid">{facts.map(([n, t]) => <div key={n} className="tb-fact"><b>{n}</b><span>{t}</span></div>)}</div>
      <ul className="tb-list">
        <li>An AI tutor inside every lesson that knows what you&apos;re working on.</li>
        <li>A certificate of completion with a link anyone can verify.</li>
        <li>Module 0 is free, no card, so you can judge it before paying anything.</li>
        <li><strong>{SITE.refundShort}.</strong> If it isn&apos;t for you, email us and you get every cent back.</li>
      </ul>
      <div className="tb-compare">
        <p>The average coding bootcamp costs about <strong>$14,000</strong> (Course Report).</p>
        <p>This course is <strong>{saleActive() ? SALE.full : SITE.foundingPrice}</strong>, self-paced, and teaches you to build with today&apos;s AI tools{saleActive() ? ` (New Year price until ${SALE.endsLabel})` : ""}.</p>
      </div>
    </section>
  );
}
