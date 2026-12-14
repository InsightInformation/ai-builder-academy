import Link from "next/link";
import Legal from "@/components/Legal";
import { SITE } from "@/lib/config";
import GiftButton from "./GiftButton";

export const metadata = {
  title: "Give AI Builder Academy as a gift",
  description: "Give someone the skill of building real software with AI. The gift code arrives by email instantly and never expires.",
  alternates: { canonical: "/gift" },
};

export default async function Gift({ searchParams }: { searchParams: Promise<{ sent?: string; for?: string }> }) {
  const { sent, for: who } = await searchParams;
  if (sent)
    return (
      <Legal dated={false} title="Your gift is on its way">
        <p>Thank you. Check your email in the next few minutes: we&apos;ve sent you a gift code and a link you can forward or print. The receipt from Stripe arrives separately.</p>
        <p>Didn&apos;t get it? Check spam, or email <strong>{SITE.contactEmail}</strong> and we&apos;ll resend it.</p>
        <p><Link href="/">Back to the homepage</Link></p>
      </Legal>
    );
  return (
    <Legal dated={false} title="Give AI Builder Academy as a gift">
      <p>
        Know someone with app ideas, or someone who wants a real skill for the new year? Give them the full academy: everything they need to build and
        launch real software with AI, starting from zero.
      </p>
      {who === "teen" && (
        <p>
          <strong>Buying for your teen?</strong> This is the right way to do it. You pay here, the code comes to your email, and your teen redeems it on
          their own free account. Students under 18 follow the same lessons using GitHub Copilot (free to start), and the AI tutor applies extra safety rules for them.
        </p>
      )}
      <GiftButton label={`Buy the gift for ${SITE.foundingPrice}`} />
      <h2>How it works</h2>
      <ol>
        <li>Pay securely through Stripe. No account needed.</li>
        <li>You get an email right away with a gift code and a redeem link. Forward it, print it, or write the code in a card.</li>
        <li>They open the link, create a free account, and the full course unlocks. The code never expires.</li>
      </ol>
      <h2>What they get</h2>
      <ul>
        <li>All 11 modules, from a first live web page to launching their own product</li>
        <li>Five hands-on projects plus a capstone built around their own idea</li>
        <li>An AI tutor in every lesson, unit tests, and a verifiable certificate of completion</li>
        <li>Lifetime access, including future updates</li>
      </ul>
      <h2>Questions</h2>
      <p>
        <strong>Can I get a refund?</strong> Yes, within {SITE.refundDays} days if the code hasn&apos;t been used. Email {SITE.contactEmail}.<br />
        <strong>What if they already have the Starter plan?</strong> The code covers their upgrade to the full course.<br />
        <strong>Is it suitable for teens?</strong> Yes, from age 13 with a parent&apos;s or guardian&apos;s permission. Teens follow their own setup steps in the lessons.
      </p>
    </Legal>
  );
}
