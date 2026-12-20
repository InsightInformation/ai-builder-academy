"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import { sb } from "@/lib/client";

type Provider = "google" | "apple";

// Turn buttons on once each provider is set up in Supabase: NEXT_PUBLIC_OAUTH_PROVIDERS=google,apple
const ENABLED = (process.env.NEXT_PUBLIC_OAUTH_PROVIDERS || "").split(",").map((x) => x.trim());

export default function Login() {
  const router = useRouter();
  const [next, setNext] = useState("/learn");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [usePassword, setUsePassword] = useState(true);
  const [mode, setMode] = useState<"signup" | "login">("signup");
  const [msg, setMsg] = useState<{ ok?: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const n = q.get("next");
    const target = n === "enroll" ? "/learn?enroll=1" : n === "starter" ? "/learn?enroll=starter" : n === "teacher" ? "/teacher"
      : n && /^\/(refer|work|creators|review)(\?[\w=.%-]*)?$/.test(n) ? n : "/learn"; // a few safe pages on this site only
    setNext(target);
    if (q.get("mode") === "login") setMode("login");
    sb()?.auth.getSession().then(({ data }) => { if (data.session) router.replace(target); });
  }, [router]);

  const redirectTo = () => `${window.location.origin}${next}`;

  async function oauth(provider: Provider) {
    const client = sb();
    if (!client) return setMsg({ text: "Sign-in isn't available right now. Please try again shortly." });
    setBusy(true);
    const { error } = await client.auth.signInWithOAuth({ provider, options: { redirectTo: redirectTo() } });
    if (error) { setBusy(false); setMsg({ text: error.message }); }
  }

  async function magicLink(e: React.FormEvent) {
    e.preventDefault();
    const client = sb();
    if (!client) return;
    setBusy(true); setMsg(null);
    const { error } = await client.auth.signInWithOtp({ email, options: { emailRedirectTo: redirectTo() } });
    setBusy(false);
    if (error) return setMsg({ text: error.message });
    setMsg({ ok: true, text: `Check ${email} for your sign-in link. Open it on this device to sign straight in.` });
  }

  async function withPassword(e: React.FormEvent) {
    e.preventDefault();
    const client = sb();
    if (!client) return;
    if (password.length < 8) return setMsg({ text: "Password must be at least 8 characters." });
    setBusy(true); setMsg(null);
    if (mode === "signup") {
      const { data, error } = await client.auth.signUp({
        email, password, options: { data: { full_name: name.trim() }, emailRedirectTo: redirectTo() },
      });
      setBusy(false);
      if (error) return setMsg({ text: error.message });
      if (data.session) return router.push(next);
      return setMsg({ ok: true, text: `Almost done: open the email we just sent to ${email} and tap Confirm. You'll land right back in your course.` });
    }
    const { error } = await client.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) return setMsg({ text: error.message === "Invalid login credentials" ? "Wrong email or password." : error.message });
    router.push(next);
  }

  const enrolling = next.includes("enroll");
  const starterPlan = next.includes("enroll=starter");

  return (
    <>
      <Header />
      <div className="authwrap">
      <main className="auth">
        <span className="eyebrow">{starterPlan ? "STARTER PLAN" : enrolling ? "FOUNDING ENROLLMENT" : "MODULE 0 IS FREE"}</span>
        <h1 style={{ fontSize: "clamp(28px,4vw,40px)" }}>{enrolling ? "Create your account to enroll" : "Start learning free"}</h1>
        <p style={{ color: "var(--mute)", marginTop: 0 }}>
          {enrolling ? "One step, then you'll go straight to secure checkout." : "Module 0 is free. Your progress saves automatically, and anything you did in the preview comes with you."}
        </p>

        {(ENABLED.includes("google") || ENABLED.includes("apple")) && <div className="oauth">
          {ENABLED.includes("google") && <button className="obtn" disabled={busy} onClick={() => oauth("google")}>
            <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>
            Continue with Google
          </button>}
          {ENABLED.includes("apple") && <button className="obtn apple" disabled={busy} onClick={() => oauth("apple")}>
            <svg width="18" height="20" viewBox="0 0 17 20" aria-hidden="true"><path fill="currentColor" d="M14.1 10.6c0-2.5 2-3.7 2.1-3.8-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.8-1.7 0-3.3 1-4.1 2.5-1.8 3.1-.5 7.6 1.3 10.1.8 1.2 1.8 2.6 3.2 2.5 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.2 3.1-2.4 1-1.4 1.4-2.8 1.4-2.8s-2.9-1.1-3-4.2zM11.6 3.1c.7-.9 1.2-2 1.1-3.1-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.9-1.1 3 1.1.1 2.2-.6 2.9-1.4z"/></svg>
            Continue with Apple
          </button>}
        </div>}

        {(ENABLED.includes("google") || ENABLED.includes("apple")) && <div className="divider"><span>or use your email</span></div>}

        {!usePassword ? (
          <form onSubmit={magicLink}>
            <label>Email<input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" /></label>
            {msg && <p className={msg.ok ? "okmsg" : "err"} role="alert">{msg.text}</p>}
            <button className="btn red" disabled={busy}>{busy ? "Sending…" : "Email me a sign-in link"}</button>
            <p className="small" style={{ margin: 0 }}>No password needed. New here? This creates your free account.</p>
          </form>
        ) : (
          <form onSubmit={withPassword}>
            {mode === "signup" && <label>Full name (for your certificate)<input id="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></label>}
            <label>Email<input id="email2" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
            <label>Password<input id="password" type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
            {msg && <p className={msg.ok ? "okmsg" : "err"} role="alert">{msg.text}</p>}
            <button className="btn red" disabled={busy}>{busy ? "Please wait…" : mode === "signup" ? "Create account" : "Log in"}</button>
            <button type="button" className="linkbtn" onClick={() => { setMode(mode === "signup" ? "login" : "signup"); setMsg(null); }}>
              {mode === "signup" ? "Have an account? Log in" : "New here? Create an account"}
            </button>
          </form>
        )}
        <button className="linkbtn" onClick={() => { setUsePassword(!usePassword); setMsg(null); }}>
          {usePassword ? "Prefer no password? Email me a sign-in link" : "Use a password instead"}
        </button>
        <p className="small" style={{ marginTop: 18 }}>
          By continuing you agree to the <Link href="/terms">Terms</Link> and <Link href="/privacy">Privacy policy</Link>.
        </p>
      </main>
      <aside className="authside" aria-hidden="true">
        <h2>From idea to real software.</h2>
        <ul>
          <li>Publish your first real web page in under an hour</li>
          <li>Build 5 real projects, step by step</li>
          <li>Pass unit tests and earn a verifiable certificate</li>
          <li>No coding background needed. Your progress saves automatically</li>
        </ul>
        <div className="quote">Short plain-English lessons, a knowledge check on every page and a clear next step, every time you log in.</div>
      </aside>
      </div>
    </>
  );
}
