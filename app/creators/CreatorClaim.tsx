"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api, sb } from "@/lib/client";

// Reads ?invite=, has the creator sign in (free), then claims their custom link and shows it.
export default function CreatorClaim() {
  const [invite, setInvite] = useState<string | null>(null);
  const [state, setState] = useState<"loading" | "out" | "done" | "error" | "none">("loading");
  const [msg, setMsg] = useState("");
  useEffect(() => {
    const inv = new URLSearchParams(window.location.search).get("invite");
    setInvite(inv);
    (async () => {
      if (!inv) return setState("none");
      const s = await sb()?.auth.getSession();
      if (!s?.data.session) return setState("out");
      try { await api("/api/referral", { invite: inv }); setState("done"); }
      catch (e) { setMsg((e as Error).message); setState("error"); }
    })();
  }, []);
  if (state === "loading") return <p className="small">Loading…</p>;
  if (state === "none") return <p>Want to partner with us? Email <strong>hello@aibuilderacademy.app</strong> with your account handle.</p>;
  if (state === "out") return (
    <div className="invite">
      <strong>Claim your link</strong>
      <div className="small">Create a free account (or log in). Your link and dashboard are ready right after.</div>
      <div><Link className="btn" href={`/login?next=${encodeURIComponent(`/creators?invite=${invite}`)}`}>Claim my link</Link></div>
    </div>
  );
  if (state === "error") return <p className="err">{msg}</p>;
  return (
    <div className="invite">
      <strong>You&apos;re set up.</strong>
      <div className="small">Your link, sales and PayPal payout email are on your dashboard.</div>
      <div><Link className="btn" href="/refer">Open my dashboard</Link></div>
    </div>
  );
}
