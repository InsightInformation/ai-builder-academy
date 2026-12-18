"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { trackPurchase } from "@/lib/track";
import { sb } from "@/lib/client";

// Landing after paying from an email buy link. The visitor may not be signed in on this device yet.
export default function Paid() {
  const [plan, setPlan] = useState("starter");
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const p = q.get("plan") || "starter";
    setPlan(p);
    trackPurchase(p, q.get("sid"));
    sb()?.auth.getSession().then(({ data }) => setSignedIn(!!data.session));
  }, []);
  const what = plan === "starter" ? "Modules 1 and 2 are unlocked" : "The full course is unlocked";
  return (
    <main className="stpage">
      <section className="st-hero">
        <h1>Payment received. You&apos;re in.</h1>
        <p className="st-sub">{what} on your account. A receipt is on its way to your email.</p>
        <Link className="st-go" href={signedIn ? "/learn" : "/login?next=/learn"}>{signedIn ? "Go to my course" : "Sign in to start"}</Link>
        {!signedIn && <p className="st-small">Use the same email you paid with. We&apos;ll send you a sign-in link, no password needed.</p>}
      </section>
    </main>
  );
}
