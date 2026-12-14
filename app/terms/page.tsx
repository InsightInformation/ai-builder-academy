import Legal from "@/components/Legal";
import { SITE } from "@/lib/config";

export const metadata = { title: "Terms of service" };

export default function Terms() {
  return (
    <Legal title="Terms of service">
      <p>These terms cover your use of {SITE.name} (&quot;we&quot;, &quot;us&quot;), operated by {SITE.legalName}. By creating an account or buying the course, you agree to them.</p>

      <h2>1. Your account</h2>
      <p>You need an account to take the course. Keep your login private; accounts are for one person and may not be shared. You must be at least 13. If you are under 18, you need permission from a parent, guardian or your school, and a parent or guardian must make any purchase. Claude Code, the main AI tool taught in the course, is only for people 18 and older, so students under 18 follow the course using Claude through GitHub Copilot, as the lessons explain. Access through a school class code is covered by the school&apos;s arrangement with us, and refunds for it go through the school.</p>

      <h2>2. What you buy</h2>
      <p>Each one-time purchase gives you personal, lifetime access to the content it includes, for as long as we operate the academy, including updates we publish. Module 0 is free for any registered account. The Starter plan includes Modules 1 and 2. The full academy includes every module, project file, unit test and the certificate. Starter students can upgrade to the full academy by paying the difference shown at checkout. Each purchase is covered by the refund policy separately.</p>

      <h2>3. Payments and refunds</h2>
      <p>Payments are processed by Stripe; we never see or store your full card number. Refunds follow our <a href="/refunds">refund policy</a>.</p>

      <h2>4. Use of course materials</h2>
      <p>The lessons, tests, screenshots, videos and starter files are ours. You may use the code you build in the course for any purpose, including commercial projects. You may not resell, republish or share the course content itself.</p>

      <h2>5. Certificates</h2>
      <p>Certificates are issued when every unit test is passed at 80% or higher. A certificate confirms completion of this course. It is not an accredited degree, license or professional credential. We may revoke a certificate obtained by cheating or account sharing.</p>

      <h2>5a. Independent academy</h2>
      <p>{SITE.name} is an independent course. It is not affiliated with, endorsed by or sponsored by any university, school, accrediting body, government agency, or any company whose products are mentioned or taught, including Anthropic, OpenAI, Google, Microsoft, Vercel, Supabase and Stripe. Product names are used only to describe the tools taught and remain the trademarks of their owners.</p>

      <h2>6. No guaranteed results</h2>
      <p>The course teaches skills. Any income, business or career result depends on your own effort, choices and circumstances. We do not promise any specific outcome.</p>

      <h2>7. Third-party tools</h2>
      <p>The course uses outside services (such as AI tools, Supabase, Stripe and Vercel). Their terms and prices are set by those companies and may change. You are responsible for your own accounts and costs with them.</p>

      <h2>8. Acceptable use</h2>
      <p>Don&apos;t misuse the site: no attempts to break security, scrape content, or harass others. We may suspend accounts that do.</p>

      <h2>9. Limitation of liability</h2>
      <p>The course is provided &quot;as is&quot;. To the extent the law allows, our total liability for any claim is limited to the amount you paid us.</p>

      <h2>9a. Referral program</h2>
      <p>
        Anyone with an account can share a personal referral link. When someone buys through your link within 30 days of clicking it, you earn the
        commission rate shown in your dashboard (25% unless we agree otherwise in writing) on the amount they paid, excluding tax. Commissions are paid by
        PayPal, usually monthly, once the purchase is past the {SITE.refundDays}-day refund window. Refunded purchases earn nothing. You can&apos;t earn
        on your own purchases. Don&apos;t use spam, misleading claims (including promises of income or results), or paid ads that bid on our name; we may
        withhold commissions and close referral accounts that break these rules. You&apos;re responsible for any taxes on what you earn. We may change or
        end the program at any time; commissions already earned will still be paid.
      </p>
      <h2>10. Changes and contact</h2>
      <p>We may update these terms and will post the new date above. These terms are governed by the laws of {SITE.state}, USA. Questions: {SITE.contactEmail}.</p>
    </Legal>
  );
}
