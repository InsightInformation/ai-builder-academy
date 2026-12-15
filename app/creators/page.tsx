import Legal from "@/components/Legal";
import CreatorClaim from "./CreatorClaim";

export const metadata = {
  title: "Creator partner program: AI Builder Academy",
  description: "Creators who teach AI: share AI Builder Academy with your audience and earn a commission on every sale through your link.",
  alternates: { canonical: "/creators" },
  robots: { index: false },
};

export default function Creators() {
  return (
    <Legal dated={false} title="Creator partner program">
      <p>
        AI Builder Academy is an online course that teaches people to build and launch real software with AI, step by step, starting from zero. Module 0
        is free, so your audience can try it before paying anything.
      </p>
      <h2>How it works</h2>
      <ul>
        <li>You get your own short link, like aibuilderacademy.app/r/yourname, plus ready-to-post videos and captions. Put the link in your bio, captions or comments.</li>
        <li>Every time someone buys through your link, you earn your commission (and after your 15th sale, at least 40% on every sale after that) on what they pay. That includes the full course, gift purchases and the $15 mini-course.</li>
        <li>A sale is yours if the buyer used your link within 30 days before paying. If they clicked someone else&apos;s link more recently, that person gets it.</li>
        <li>Your dashboard shows every sale and what you&apos;re owed. Payouts go out by PayPal each month, once the buyer&apos;s 14-day refund window has passed. Refunded sales don&apos;t earn a commission.</li>
      </ul>
      <h2>What we ask</h2>
      <ul>
        <li>Say clearly that you earn a commission when people buy (for example #ad or &quot;affiliate link&quot;). The FTC requires it.</li>
        <li>Describe it honestly: an online course on building software with AI. Please don&apos;t promise income or guaranteed results.</li>
      </ul>
      <CreatorClaim />
    </Legal>
  );
}
