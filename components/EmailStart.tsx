"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { sb } from "@/lib/client";
import { trackSignup } from "@/lib/track";

// Ad landing form: one email field. Creates the free account (sign-in link by email),
// counts the sign-up, then drops the visitor straight into the first lesson.
export default function EmailStart({ go, label = "Send me the free lesson" }: { go: string; label?: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    const client = sb();
    if (!client) return router.push(go);
    setBusy(true);
    const { error } = await client.auth.signInWithOtp({ email: email.trim(), options: { emailRedirectTo: `${window.location.origin}/learn` } });
    if (error) {
      // Bad address: let them fix it. Anything else (e.g. email rate limit): never block the lesson.
      if (/invalid|valid email/i.test(error.message)) { setBusy(false); return setErr("That email doesn't look right. Check it and try again."); }
      return router.push(go);
    }
    try { if (!localStorage.getItem("aiba_su")) { localStorage.setItem("aiba_su", "1"); trackSignup(); } } catch {}
    router.push(`${go}&sent=1`);
  }

  return (
    <form className="es-form" onSubmit={send}>
      <input type="email" required autoComplete="email" placeholder="Your email" aria-label="Your email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <button className="st-go" disabled={busy}>{busy ? "Sending…" : label}</button>
      {err && <p className="es-err" role="alert">{err}</p>}
      <p className="es-note">Free. No card. You can start reading the second you hit the button.</p>
    </form>
  );
}
