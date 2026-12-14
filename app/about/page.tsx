import Link from "next/link";
import Legal from "@/components/Legal";
import { SITE } from "@/lib/config";
import { PROOF } from "@/lib/proof";

export const metadata = {
  title: "About AI Builder Academy: is it legit?",
  description:
    "Who runs AI Builder Academy, what you get, how refunds work, and how to check it before you pay. Module 0 is free.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <Legal dated={false} title="About AI Builder Academy">
      <p>
        {SITE.name} is an independent, self-paced online course that teaches you to build and launch real software with AI, starting from
        zero. You learn to describe what you want, have AI write the code, then test it, fix it and put it online.
      </p>

      <h2>Is AI Builder Academy legit?</h2>
      <p>Here is everything you can check yourself before paying anything:</p>
      <ul>
        <li><strong>Try it free.</strong> Module 0 is free, and you can start it without an account. You publish a real web page in under an hour, so you can judge the teaching before you buy.</li>
        <li><strong>See exactly what&apos;s inside.</strong> The full curriculum, all 11 modules, is listed on the <Link href="/#curriculum">homepage</Link>.</li>
        <li><strong>Secure checkout.</strong> Payments run through Stripe. We never see or store your card number.</li>
        <li><strong>A clear refund policy.</strong> Full refund within {SITE.refundDays} days if you&apos;ve completed less than {SITE.refundMaxPct}% of the course. <Link href="/refunds">Read the policy</Link>.</li>
        <li><strong>Real support.</strong> Email {SITE.contactEmail} and a real person replies.</li>
        <li><strong>Verifiable certificates.</strong> Every certificate has a unique ID and its own public verification link, so anyone can confirm it&apos;s real.</li>
      </ul>

      <h2>Who built it</h2>
      <p>
        {SITE.name} is run by an independent founder who builds software with AI. The course teaches the same method used to build these live
        products:
      </p>
      <ul>
        {PROOF.map((x) => (
          <li key={x.name}><strong>{x.name}</strong>: {x.what.toLowerCase()}.</li>
        ))}
      </ul>

      <h2>What you get</h2>
      <ul>
        <li>11 modules, from your first live page to a launched product, in short 10 to 15 minute lessons.</li>
        <li>Five hands-on projects plus a capstone built around your own idea.</li>
        <li>An AI tutor inside every lesson that answers questions about that lesson.</li>
        <li>A unit test after each module, and a certificate of completion when you pass them all at {SITE.passPct}% or higher.</li>
        <li>Lifetime access, including future updates.</li>
      </ul>

      <h2>Pricing</h2>
      <p>
        Module 0 is free. The Starter plan ({SITE.starterPrice}) unlocks Modules 1 and 2. The full academy is {SITE.foundingPrice} one time, and if you
        start with Starter, the {SITE.upgradePrice} upgrade means your {SITE.starterPrice} counts toward it. No subscription.
      </p>

      <h2>What we don&apos;t claim</h2>
      <p>
        The certificate is a certificate of completion, not an accredited degree or license. We teach a skill people and businesses pay for, but we
        don&apos;t promise income or a job: results depend on your idea and effort. {SITE.name} is not affiliated with or endorsed by Anthropic,
        OpenAI, Google or the other companies whose tools are taught.
      </p>

      <h2>Contact</h2>
      <p>
        Questions before you buy? Email <strong>{SITE.contactEmail}</strong> or use the <Link href="/contact">contact page</Link>.
      </p>
    </Legal>
  );
}
