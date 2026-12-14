import Legal from "@/components/Legal";
import { SITE } from "@/lib/config";

export const metadata = { title: "Privacy policy" };

export default function Privacy() {
  return (
    <Legal title="Privacy policy">
      <p>This policy explains what {SITE.name} collects and why. We collect only what we need to run the course.</p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>Account details:</strong> your name and email, so you can log in and receive your certificate.</li>
        <li><strong>Course progress:</strong> pages completed, knowledge-check answers and unit test scores.</li>
        <li><strong>Payment records:</strong> Stripe handles card details. We receive only confirmation that you paid and your email.</li>
        <li><strong>Basic usage data:</strong> standard hosting logs and anonymous analytics to keep the site working. If you arrive from an ad, advertising cookies from Meta or Google may record that you visited or enrolled, so we can measure which ads work. When you enroll, a scrambled (hashed) form of your email may be shared with Google to match the sale to an ad click; your actual email is not sent. You can block these in your browser or ad settings.</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To give you access to the course and save your progress</li>
        <li>To issue and verify your certificate</li>
        <li>To send account and course emails (you can opt out of any marketing emails)</li>
      </ul>

      <h2>What&apos;s public</h2>
      <p>If you earn a certificate, anyone with its ID can view the name on it and the issue date at the verification page. Nothing else about you is public.</p>

      <h2>Who we share it with</h2>
      <p>We never sell your data. We use trusted providers to run the site: Supabase (accounts and database), Stripe (payments) and Vercel (hosting). They process data only to provide their service.</p>

      <h2>Your choices</h2>
      <p>You can ask us to see, correct or delete your data at any time by emailing {SITE.contactEmail}. Deleting your account removes your progress and certificate.</p>

      <h2>Security</h2>
      <p>Data is encrypted in transit, and database rules ensure each student can only access their own records.</p>
    </Legal>
  );
}
