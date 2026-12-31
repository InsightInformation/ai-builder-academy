import { approvedReviews } from "@/lib/reviews";
import { SITE } from "@/lib/config";
import { SALE, saleActive } from "@/lib/sale";
import { PRO } from "@/lib/pro";

// The buy offer, shown first on ad landing pages: sale price, deadline, one real review, buy button.
// The free lesson sits under it as the lower-commitment option.
function firstSentences(text: string, max = 170) {
  const parts = text.replace(/\s+/g, " ").trim().match(/[^.!?]+[.!?]+/g) || [text];
  let out = "";
  for (const s of parts) {
    if ((out + s).length > max && out) break;
    out += s;
  }
  return out.trim();
}

export default async function OfferCard({ from, regional }: { from: string; regional?: { name: string; price: string } }) {
  const sale = !regional && saleActive();
  const reviews = await approvedReviews(6);
  const pick = reviews.filter((r) => r.rating === 5).sort((a, b) => b.body.length - a.body.length)[0];
  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
  const daysLeft = Math.max(0, Math.ceil((SALE.ends - Date.now()) / 86400000));
  return (
    <div className="offer">
      {regional && <p className="offer-flag">Special price for {regional.name}</p>}
      {sale && (
        <p className="offer-flag">
          New Year price ends {SALE.endsLabel}
          {daysLeft <= 14 ? ` · ${daysLeft === 1 ? "last day" : `${daysLeft} days left`}` : ""}
        </p>
      )}
      <p className="offer-price">
        <b>{regional ? regional.price : sale ? SALE.full : SITE.foundingPrice}</b>
        {sale && <s>{SITE.normalPrice}</s>}
        <span>30-Day Business Launch, lifetime access</span>
      </p>
      <p className="offer-perk">An investment in yourself: the skills to build websites, apps and businesses people pay for. Includes the business module and a lesson built around your own idea.</p>
      <a className="offer-btn" href={`/api/buy-now?from=${from}${regional ? "&r=1" : ""}`}>Start building your business for {regional ? regional.price : sale ? SALE.full : SITE.foundingPrice}</a>
      <p className="offer-guar">Learn it or your money back: 30-day guarantee, no questions asked.</p>
      {!regional && <p className="offer-pro"><b>Want the business toolkit too?</b> Pro adds 3 business playbooks, proposal, contract and invoice templates, and 3 starter apps to customize. <a href={`/api/buy-now?plan=pro&from=${from}`}>Get Pro for {PRO.price}</a></p>}
      {pick && (
        <figure className="offer-rv">
          <div className="rv-stars" aria-label={`Average ${avg.toFixed(1)} out of 5 stars`}>{"★".repeat(Math.round(avg))}</div>
          <blockquote>&ldquo;{firstSentences(pick.body)}&rdquo;</blockquote>
          <figcaption>
            {pick.name}{pick.purchased ? " · Verified student" : pick.progress > 0 ? " · Took the free module" : ""}
            {reviews.length > 1 ? <><br /><a href="#reviews">Read all {reviews.length} real reviews ({avg.toFixed(1)} average)</a></> : null}
          </figcaption>
        </figure>
      )}
    </div>
  );
}
