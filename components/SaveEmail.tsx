"use client";
import { useState } from "react";
import Link from "next/link";
import { sb } from "@/lib/client";

// One-field account creation for guests: a sign-in link by email, no password.
// Guest progress on this device merges into the account when they open the link.
export default function SaveEmail({ why }: { why: string }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "sent" | "err">("idle");
  const [err, setErr] = useState("");

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const client = sb();
    if (!client) { setState("err"); setErr("Sign-up isn't available right now. Try again shortly."); return; }
    setState("busy");
    const { error } = await client.auth.signInWithOtp({ email: email.trim(), options: { emailRedirectTo: `${window.location.origin}/learn` } });
    if (error) { setState("err"); setErr(error.message); return; }
    setState("sent");
  }

  if (state === "sent") return (
    <div className="savecard">
      <div><strong>Check your email.</strong><div className="small">Tap the link we sent to {email} to save your progress. You can keep going here meanwhile.</div></div>
    </div>
  );

  return (
    <form className="savecard saveemail" onSubmit={send}>
      <div><strong>{why}</strong><div className="small">Enter your email and we&apos;ll send a link that saves your progress. Free, no password, no card.</div></div>
      <div className="saveemail-row">
        <input type="email" required autoComplete="email" placeholder="you@email.com" aria-label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button className="btn red" disabled={state === "busy"}>{state === "busy" ? "Sending…" : "Save my progress"}</button>
      </div>
      {state === "err" && <p className="small" role="alert">{err}</p>}
      <p className="small" style={{ margin: 0 }}>Prefer Google or a password? <Link href="/login">Other ways to sign up</Link></p>
    </form>
  );
}
