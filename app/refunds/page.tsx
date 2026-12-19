import Legal from "@/components/Legal";
import { SITE } from "@/lib/config";

export const metadata = { title: "Refund policy" };

export default function Refunds() {
  return (
    <Legal title="Refund policy">
      <h2>30-day money-back guarantee</h2>
      <p>
        If the course isn&apos;t right for you, ask within <strong>{SITE.refundDays} days</strong> of your purchase and we&apos;ll refund you in full.
        No questions asked, however much of the course you&apos;ve done.
      </p>

      <p>
        <strong>AI for Your Job ($15 mini-course):</strong> full refund within 30 days of purchase, for any reason, however much of it you&apos;ve read.
      </p>
      <h2>How to request one</h2>
      <ul>
        <li>Email <strong>{SITE.contactEmail}</strong> from the email address you bought with and ask for a refund.</li>
        <li>We check your purchase date, then confirm by email. Approved refunds are usually processed within 1–2 business days.</li>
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
