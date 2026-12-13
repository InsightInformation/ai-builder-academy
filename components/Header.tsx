"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { sb } from "@/lib/client";

export default function Header({ pct }: { pct?: number }) {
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
          <span className="mark">
            <svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 13 L8 3 L13 13 L8 10Z" fill="#fff" /></svg>
          </span>
          <span>
            AI Builder Academy
            <small style={{ display: "block", font: "500 12px Geist,sans-serif", color: "var(--mute)" }}>Turn your idea into real software</small>
          </span>
        </Link>
        <nav>
          {pct !== undefined ? (
            <>
              <span className="pill">{pct}% complete</span>
              <Link className="btn ghost hide-s" href="/resources">Resources</Link>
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
