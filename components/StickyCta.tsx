import Link from "next/link";
import { SITE } from "@/lib/config";

// Phone-only bar so the next step is always one tap away. Free first: most visitors from ads aren't ready to pay yet.
export default function StickyCta() {
  return (
    <div className="stickycta">
      <div><strong>First lesson free</strong> <span>then {SITE.starterPrice} to keep going</span></div>
      <Link className="btn red" href="/learn" style={{ whiteSpace: "nowrap" }}>Start free</Link>
    </div>
  );
}
