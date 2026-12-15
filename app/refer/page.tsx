import Legal from "@/components/Legal";
import ReferBox from "./ReferBox";

export const metadata = {
  title: "Share AI Builder Academy and earn 25%",
  description: "Get your own link to AI Builder Academy. When someone buys through it, you earn 25% of what they pay.",
  alternates: { canonical: "/refer" },
};

export default function Refer() {
  return (
    <Legal dated={false} title="Share it and earn 25%">
      <p>Get your own link to AI Builder Academy. Post it, text it or put it in your bio. When someone buys the course through your link, you earn 25% of what they pay.</p>
      <ul>
        <li>Your link is free. You don&apos;t need to buy the course.</li>
        <li>A sale counts if they buy within 30 days of clicking your link.</li>
        <li>You&apos;re paid by PayPal each month, once the buyer&apos;s 14-day refund window has passed.</li>
        <li>Say honestly what it is: an online course on building software with AI. Please don&apos;t promise income or results.</li>
      </ul>
      <ReferBox />
    </Legal>
  );
}
