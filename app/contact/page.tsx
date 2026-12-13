import Legal from "@/components/Legal";
import { SITE } from "@/lib/config";

export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <Legal title="Contact">
      <p>Questions about the course, your account, billing or a refund? Email us. Most questions are answered within minutes by our AI support assistant, and anything that needs a person gets a reply within 2 business days.</p>
      <p className="contactmail"><a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a></p>
      <h2>Helpful to include</h2>
      <ul>
        <li>The email address on your account</li>
        <li>The module and lesson, if your question is about the course</li>
        <li>A screenshot, if something isn&apos;t working</li>
      </ul>
    </Legal>
  );
}
