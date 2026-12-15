import Legal from "@/components/Legal";
import { SITE } from "@/lib/config";

export const metadata = { title: "Refund policy" };

export default function Refunds() {
  return (
    <Legal title="Refund policy">
      <h2>Who can get a refund</h2>
      <p>You can get a full refund for a purchase if <strong>both</strong> of these are true:</p>
      <ul>
        <li>You ask within <strong>{SITE.refundDays} days</strong> of that purchase, and</li>
        <li>You&apos;ve completed <strong>less than {SITE.refundMaxPct}%</strong> of the course, as shown on the progress meter in your account.</li>
      </ul>
      <p>
        That gives you time to try the lessons and decide if the course fits you. Once you&apos;ve completed {SITE.refundMaxPct}% or more,
        you&apos;ve received a substantial part of what you paid for, so the purchase is final. If you earn the certificate, the purchase is also final.
      </p>

      <p>
        <strong>AI for Your Job ($15 mini-course):</strong> full refund within 14 days of purchase, for any reason, however much of it you&apos;ve read.
      </p>
      <h2>How to request one</h2>
      <ul>
        <li>Email <strong>{SITE.contactEmail}</strong> from the email address you bought with and ask for a refund.</li>
        <li>We check your purchase date and course progress, then confirm by email. Approved refunds are usually processed within 1–2 business days.</li>
        <li>Refunds go back to your original payment method. Your bank may take 5–10 business days to show it.</li>
        <li>After a refund, access to what that purchase unlocked ends. Your free account and Module 0 stay available.</li>
        <li>Refunding the {SITE.upgradePrice} upgrade returns you to the Starter plan.</li>
      </ul>

      <h2>If something isn&apos;t working</h2>
      <p>
        If something is broken or you can&apos;t access what you paid for, contact us any time, no matter your progress or how long ago you bought,
        and we&apos;ll fix it. If we can&apos;t, we&apos;ll refund you.
      </p>

      <h2>Your legal rights</h2>
      <p>Nothing in this policy limits any refund rights you have under the law where you live.</p>
    </Legal>
  );
}
