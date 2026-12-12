"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import { sb } from "@/lib/client";

export default function Login() {
  const router = useRouter();
  const [mode, setMode] = useState<"signup" | "login">("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<{ ok?: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("mode") === "login") setMode("login");
    sb()?.auth.getSession().then(({ data }) => { if (data.session) router.replace("/learn"); });
  }, [router]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const client = sb();
    if (!client) return setMsg({ text: "The site isn't connected to Supabase yet." });
    if (password.length < 8) return setMsg({ text: "Password must be at least 8 characters." });
    setBusy(true);
    setMsg(null);
    if (mode === "signup") {
      const { data, error } = await client.auth.signUp({
        email,
        password,
        options: { data: { full_name: name.trim() }, emailRedirectTo: `${window.location.origin}/learn` },
      });
      setBusy(false);
      if (error) return setMsg({ text: error.message });
      if (data.session) return router.push("/learn");
      return setMsg({ ok: true, text: "Check your email to confirm your account. The link brings you straight to Module 0." });
    }
    const { error } = await client.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) return setMsg({ text: error.message });
    router.push("/learn");
  }

  return (
    <>
      <Header />
      <main className="auth">
        <h1 style={{ fontSize: "clamp(28px,4vw,40px)" }}>{mode === "signup" ? "Start free" : "Welcome back"}</h1>
        <p style={{ color: "var(--mute)" }}>
          {mode === "signup" ? "Create a free account to start Module 0 and save your progress." : "Log in to continue where you left off."}
        </p>
        <form onSubmit={submit}>
          {mode === "signup" && (
            <label>Full name (shown on your certificate)<input id="name" value={name} onChange={(e) => setName(e.target.value)} required /></label>
          )}
          <label>Email<input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
          <label>Password<input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
          {msg && <p className={msg.ok ? "okmsg" : "err"} role="alert">{msg.text}</p>}
          <button className="btn red" disabled={busy}>{busy ? "Please wait…" : mode === "signup" ? "Create free account" : "Log in"}</button>
        </form>
        <button className="linkbtn" onClick={() => { setMode(mode === "signup" ? "login" : "signup"); setMsg(null); }}>
          {mode === "signup" ? "Already have an account? Log in" : "New here? Create a free account"}
        </button>
      </main>
    </>
  );
}
