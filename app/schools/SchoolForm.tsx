"use client";
import { useState } from "react";

export default function SchoolForm() {
  const [f, setF] = useState({ name: "", email: "", school: "", role: "", students: "", message: "", website: "" });
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [err, setErr] = useState("");
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("busy"); setErr("");
    try {
      const res = await fetch("/api/school-inquiry", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(f) });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || "Something went wrong.");
      setState("done");
    } catch (e) { setErr((e as Error).message); setState("idle"); }
  };
  if (state === "done") return <p className="okmsg"><strong>Thanks. We&apos;ll reply within one school day.</strong></p>;
  const row = { display: "grid", gap: 6, marginBottom: 12 } as const;
  const box = { minHeight: 44, font: "inherit", fontSize: 16, padding: "8px 12px", borderRadius: 10, border: "1px solid var(--line2)", background: "var(--card)", color: "var(--ink)" } as const;
  return (
    <form onSubmit={send} style={{ maxWidth: 560 }}>
      <label style={row}>Your name<input style={box} required value={f.name} onChange={set("name")} autoComplete="name" /></label>
      <label style={row}>School email<input style={box} required type="email" value={f.email} onChange={set("email")} autoComplete="email" /></label>
      <label style={row}>School or organization<input style={box} required value={f.school} onChange={set("school")} autoComplete="organization" /></label>
      <label style={row}>Your role<input style={box} value={f.role} onChange={set("role")} placeholder="e.g. CTE director, CS teacher" /></label>
      <label style={row}>About how many students?<input style={box} inputMode="numeric" value={f.students} onChange={set("students")} /></label>
      <label style={row}>Anything else?<textarea style={{ ...box, minHeight: 100 }} value={f.message} onChange={set("message")} maxLength={2000} /></label>
      <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={set("website")} style={{ position: "absolute", left: -9999, width: 1, height: 1 }} />
      <button className="btn red" disabled={state === "busy"}>{state === "busy" ? "Sending…" : "Request a pilot or quote"}</button>
      {err && <p className="err">{err}</p>}
    </form>
  );
}
