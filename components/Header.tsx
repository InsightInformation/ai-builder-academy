"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { sb } from "@/lib/client";
import LogoMark from "@/components/LogoMark";

export default function Header({ pct, guest }: { pct?: number; guest?: boolean }) {
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => {
    const client = sb();
    if (!client) return;
    client.auth.getSession().then(({ data }) => setSignedIn(!!data.session));
    const { data } = client.auth.onAuthStateChange((_e, s) => setSignedIn(!!s));
    return () => data.subscription.unsubscribe();
  }, []);
  return (
    <header className="top">
      <div className="wrap">
        <Link className="brand" href="/">
          <LogoMark size={34} />
          <span>
            AI Builder Academy
            <small style={{ display: "block", font: "500 12px Geist,sans-serif", color: "var(--mute)" }}>Build your business online with AI</small>
          </span>
        </Link>
        <nav>
          {pct !== undefined ? (
            <>
              <span className={`pill ${guest ? "hide-s" : ""}`}>{pct}% complete</span>
              {guest ? <Link className="btn red" href="/login">Save progress</Link> : <Link className="btn ghost hide-s" href="/resources">Resources</Link>}
            </>
          ) : (
            <>
              <Link className="btn ghost hide-s" href="/#curriculum">Curriculum</Link>
              {!signedIn && <Link className="btn ghost hide-s" href="/login?mode=login">Log in</Link>}
              <Link className="btn red" href="/learn">{signedIn ? "Continue learning" : "Start free"}</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
