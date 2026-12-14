"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/client";

type Flag = { id: number; email: string; lesson: string | null; kind: string; teen: boolean; question: string | null; reviewed: boolean; created_at: string };
const LABEL: Record<string, string> = { crisis: "Crisis", personal: "Shared personal info", mature: "Mature topic" };

// Admin: tutor chats where a safety rule applied. Crisis alerts are also emailed as they happen.
export default function AdminFlags() {
  const [flags, setFlags] = useState<Flag[] | null>(null);
  const [err, setErr] = useState("");
  const load = () => api<{ flags: Flag[] }>("/api/admin/flags").then((r) => setFlags(r.flags)).catch((e) => setErr((e as Error).message));
  useEffect(() => { load(); }, []);
  const done = async (id: number) => { await api("/api/admin/flags", { reviewed: id }).catch(() => {}); load(); };
  return (
    <>
      <h2 style={{ fontSize: 22, marginTop: 30 }}>Tutor safety log</h2>
      {err ? <p className="small">{err}</p> : !flags ? null : !flags.length ? <p className="small">Nothing flagged. Crisis mentions from anyone, and personal info or mature topics from students under 18, appear here.</p> : (
        <div className="tw"><table className="restable">
          <thead><tr><th>When</th><th>Type</th><th>Student</th><th>Lesson</th><th>Their message</th><th></th></tr></thead>
          <tbody>{flags.map((f) => (
            <tr key={f.id} style={{ opacity: f.reviewed ? 0.5 : 1 }}>
              <td>{f.created_at.slice(0, 16).replace("T", " ")}</td>
              <td><b style={{ color: f.kind === "crisis" ? "#b3261e" : undefined }}>{LABEL[f.kind] ?? f.kind}</b></td>
              <td>{f.email}{f.teen && <div className="small">Under 18</div>}</td>
              <td>{f.lesson}</td>
              <td style={{ maxWidth: 360 }}>{f.question}</td>
              <td>{f.reviewed ? "Reviewed" : <button className="linkbtn" onClick={() => done(f.id)}>Mark reviewed</button>}</td>
            </tr>))}</tbody>
        </table></div>
      )}
    </>
  );
}
