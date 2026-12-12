import Legal from "@/components/Legal";
import { SITE } from "@/lib/config";

export const metadata = { title: "Refund policy — AI Builder Academy" };

export default function Refunds() {
  return (
    <Legal title="Refund policy">
      <h2>{SITE.refundDays}-day money-back guarantee</h2>
      <p>
        If the course isn&apos;t right for you, email <strong>{SITE.contactEmail}</strong> within {SITE.refundDays} days of purchase
        and we&apos;ll refund you in full. No forms, no hoops.
      </p>
      <h2>How refunds work</h2>
      <ul>
        <li>Send the email you bought with and the word &quot;refund&quot;.</li>
        <li>We reply within 2 business days and issue the refund to your original payment method.</li>
        <li>Your bank may take 5–10 business days to show it.</li>
        <li>After a refund, access to Modules 1–10 ends. Your free account and Module 0 stay available.</li>
      </ul>
      <h2>After {SITE.refundDays} days</h2>
      <p>Purchases are final after {SITE.refundDays} days, except where the law requires otherwise. If something is broken or you can&apos;t access what you paid for, contact us any time and we&apos;ll make it right.</p>
    </Legal>
  );
}
