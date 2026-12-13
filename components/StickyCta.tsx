import Link from "next/link";
import { SITE } from "@/lib/config";

// Phone-only bar so the next step is always one tap away.
export default function StickyCta() {
  return (
    <div className="stickycta">
      <div><strong>{SITE.foundingPrice}</strong> <span>founding price · {SITE.refundShort}</span></div>
      <Link className="btn red" href="/learn?enroll=1">Enroll</Link>
    </div>
  );
}
