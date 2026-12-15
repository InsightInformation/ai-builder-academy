"use client";
import { useState } from "react";
import { api } from "@/lib/client";

type Made = { code: string; rate: number; invite: string; share: string };

// Admin: make a creator invite (custom link name + commission) and a ready-to-send DM.
export default function AdminCreators() {
  const [handle, setHandle] = useState("");
  const [rate, setRate] = useState(30);
  const [made, setMade] = useState<Made | null>(null);
  const [err, setErr] = useState("");
  const [copied, setCopied] = useState("");
  const create = async () => {
    setErr(""); setMade(null);
    try { setMade(await api<Made>("/api/admin/creators", { handle, rate })); } catch (e) { setErr((e as Error).message); }
  };
  const dm = made
    ? `Hey! I run AI Builder Academy, an online course that teaches people to build and launch real apps with AI from zero (Module 0 is free). Your content fits it really well, so we'd love to have you as a partner.\n\nYou'd get your own link (aibuilderacademy.app/?ref=${made.code}) and earn ${made.rate}% of every sale that comes through it, paid monthly by PayPal.\n\nClaim your link and dashboard here:\n${made.invite}\n\nNo minimum posts, no contract. Happy to answer any questions!`
    : "";
  const copy = async (t: string, what: string) => { try { await navigator.clipboard.writeText(t); setCopied(what); setTimeout(() => setCopied(""), 2000); } catch {} };
  return (
    <div className="invite" style={{ marginTop: 12 }}>
      <strong>Invite a creator</strong>
      <div className="small">Their link name (usually their handle) and commission. They claim it with a free account, then see their own sales and set a PayPal email.</div>
      <div className="invite-link">
        <input placeholder="Handle, e.g. colton.ai.dean" value={handle} onChange={(e) => setHandle(e.target.value)} aria-label="Creator handle" />
        <input type="number" min={1} max={60} value={rate} onChange={(e) => setRate(Number(e.target.value))} aria-label="Commission percent" style={{ maxWidth: 90 }} />
        <span className="small">%</span>
        <button className="btn" onClick={create} disabled={!handle.trim()}>Make invite</button>
      </div>
      {err && <p className="err">{err}</p>}
      {made && (
        <>
          <div className="small">Their share link will be <b>{made.share}</b> once they claim it.</div>
          <textarea readOnly value={dm} rows={9} style={{ width: "100%", font: "inherit", padding: 10 }} aria-label="Message to send" />
          <div className="invite-link">
            <button className="btn" onClick={() => copy(dm, "dm")}>{copied === "dm" ? "Copied" : "Copy message"}</button>
            <button className="btn ghost" onClick={() => copy(made.invite, "link")}>{copied === "link" ? "Copied" : "Copy invite link only"}</button>
          </div>
        </>
      )}
    </div>
  );
}
