"use client";
import { useState } from "react";

export default function JoinForm() {
  const [code, setCode] = useState("");
  const [err, setErr] = useState("");
  const go = (e: React.FormEvent) => {
    e.preventDefault();
    const c = code.trim().toUpperCase().replace(/\s+/g, "");
    const full = c.startsWith("CLASS-") ? c : "CLASS-" + c;
    if (!/^CLASS-[A-HJ-NP-Z2-9]{8}$/.test(full)) return setErr("That doesn't look like a class code. It has 8 letters and numbers after CLASS-.");
    try { localStorage.setItem("aiba_class", full); } catch {}
    window.location.href = "/learn?class=" + full;
  };
  return (
    <form onSubmit={go} className="field">
      <input value={code} onChange={(e) => { setCode(e.target.value); setErr(""); }} placeholder="CLASS-XXXXXXXX" aria-label="Class code" autoCapitalize="characters" autoComplete="off" required />
      <button className="btn red">Join</button>
      {err && <p className="err" style={{ flexBasis: "100%" }}>{err}</p>}
    </form>
  );
}
