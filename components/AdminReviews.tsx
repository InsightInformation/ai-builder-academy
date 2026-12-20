"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/client";

type R = { id: string; email: string | null; user_id: string | null; rating: number; body: string; display_name: string; consent: boolean; knows_founder: boolean; progress_pct: number; purchased: boolean; status: string; created_at: string };

// Approve or hide student reviews. Only reviews the student agreed to share can be approved.
export default function AdminReviews() {
  const [list, setList] = useState<R[] | null>(null);
  const [err, setErr] = useState("");
  const load = () => api<{ reviews: R[] }>("/api/admin/reviews").then((r) => setList(r.reviews)).catch((e) => setErr(e.message));
  useEffect(() => { load(); }, []);
  const tag = async (id: string, knowsFounder: boolean) => { try { await api("/api/admin/reviews", { id, knowsFounder }); load(); } catch (e) { setErr((e as Error).message); } };
  const set = async (id: string, status: string) => { try { await api("/api/admin/reviews", { id, status }); load(); } catch (e) { setErr((e as Error).message); } };
  if (err) return <p className="err">{err}</p>;
  if (!list) return <p className="small">Loading…</p>;
  if (!list.length) return <p className="small">No reviews yet. Share aibuilderacademy.app/review with students.</p>;
  return (
    <div className="tw"><table className="restable">
      <thead><tr><th>Status</th><th>Stars</th><th>Review</th><th>Name</th><th>Student</th><th></th></tr></thead>
      <tbody>{list.map((r) => (
        <tr key={r.id}>
          <td>{r.status}{!r.consent && <><br /><span className="small">not shareable</span></>}</td>
          <td>{"★".repeat(r.rating)}</td>
          <td style={{ maxWidth: 380 }}>{r.body}</td>
          <td>{r.display_name}{r.knows_founder && <><br /><span className="small">knows founder</span></>}</td>
          <td>{r.user_id ? <>{r.purchased ? "paid" : "free"} · {r.progress_pct}%</> : "no account"}{r.email && <><br /><span className="small">{r.email}</span></>}</td>
          <td style={{ whiteSpace: "nowrap" }}>
            {r.status !== "approved" && r.consent && <button className="btn" onClick={() => set(r.id, "approved")}>Approve</button>}{" "}
            {r.status !== "hidden" && <button className="btn ghost" onClick={() => set(r.id, "hidden")}>Hide</button>}{" "}
            <button className="btn ghost" title="Tap for friends and family: shows 'Knows the founder' on the review" onClick={() => tag(r.id, !r.knows_founder)}>{r.knows_founder ? "Untag" : "Knows me"}</button>
          </td>
        </tr>
      ))}</tbody>
    </table></div>
  );
}
