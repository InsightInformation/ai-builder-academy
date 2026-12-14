"use client";
import { useState } from "react";
import { storedRef } from "@/components/RefCapture";

export default function GiftButton({ label }: { label: string }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const buy = async () => {
    setBusy(true); setErr("");
    try {
      const res = await fetch("/api/gift-checkout", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ref: storedRef() }) });
      const j = await res.json().catch(() => ({}));
      if (!res.ok || !j.url) throw new Error(j.error || "Something went wrong.");
      window.location.href = j.url;
    } catch (e) { setErr((e as Error).message); setBusy(false); }
  };
  return (
    <p>
      <button className="btn red" onClick={buy} disabled={busy}>{busy ? "Opening checkout…" : label}</button>
      {err && <span className="err" style={{ marginLeft: 12 }}>{err}</span>}
    </p>
  );
}
