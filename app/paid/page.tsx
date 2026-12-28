"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { trackPurchase } from "@/lib/track";
import { sb } from "@/lib/client";
import { SITE } from "@/lib/config";

// Landing after paying from an email buy link. The visitor may not be signed in on this device yet.
export default function Paid() {
  const [plan, setPlan] = useState("starter");
  const [signedIn, setSignedIn] = useState(false);
  const [sid, setSid] = useState("");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const p = q.get("plan") || "starter";
    setPlan(p);
    trackPurchase(p, q.get("sid"));
    setSid(q.get("sid") || "");
    sb()?.auth.getSession().then(({ data }) => setSignedIn(!!data.session));
  }, []);
  const what = plan === "starter" ? "Modules 1 and 2 are unlocked" : plan === "pro" ? "Pro and the full course are unlocked" : "The full course is unlocked";
  return (
    <main className="stpage">
      <section className="st-hero">
        <h1>Payment received. You&apos;re in.</h1>
        <p className="st-sub">{what} on your account. A receipt is on its way to your email.</p>
        <Link className="st-go" href={signedIn ? "/learn" : "/login?next=/learn"}>{signedIn ? "Go to my course" : "Sign in to start"}</Link>
        {!signedIn && <p className="st-small">Use the same email you paid with. We&apos;ll send you a sign-in link, no password needed.</p>}
      </section>
      {plan === "starter" && /^cs_/.test(sid) && (
        <section className="st-block">
          <div className="fr-plan fr-plan-main">
            <b>+{SITE.upgradePrice}</b><span>Upgrade to the full course, one time</span>
            <p>Your {SITE.starterPrice} already counts. Add Modules 3 to 10: five real projects (logins, databases, payments, AI features), your own capstone and the certificate. Founding price for the first {SITE.foundingSeats} students; {SITE.regularPrice} after.</p>
            <p><a className="st-go" href={`/api/upsell?sid=${encodeURIComponent(sid)}`}>Upgrade now for {SITE.upgradePrice}</a></p>
            <p className="st-small">{SITE.refundShort}. Or skip this and upgrade any time from your course page.</p>
          </div>
        </section>
      )}
    </main>
  );
}
