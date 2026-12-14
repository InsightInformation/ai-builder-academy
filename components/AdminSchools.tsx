"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/client";

type Code = { code: string; school: string; seats: number; used: number; active: boolean; note: string | null; expires_on: string | null; created_at: string; teacher_email?: string | null };
type Inq = { id: number; name: string; email: string; school: string; role: string | null; students: number | null; message: string | null; created_at: string };

// Admin: create class codes for pilots and school purchases, and see quote requests from /schools.
export default function AdminSchools() {
  const [codes, setCodes] = useState<Code[] | null>(null);
  const [inq, setInq] = useState<Inq[]>([]);
  const [f, setF] = useState({ school: "", seats: "30", teacherEmail: "", note: "", expires: "" });
  const [msg, setMsg] = useState("");
  const load = () => api<{ codes: Code[]; inquiries: Inq[] }>("/api/admin/class-codes").then((r) => { setCodes(r.codes); setInq(r.inquiries); }).catch((e) => setMsg((e as Error).message));
  useEffect(() => { load(); }, []);
  const create = async (e: React.FormEvent) => {
    e.preventDefault(); setMsg("");
    try {
      const r = await api<{ code: string }>("/api/admin/class-codes", { ...f, seats: Number(f.seats) });
      setMsg(`Created ${r.code}. Students join at aibuilderacademy.app/join; the teacher sees progress at aibuilderacademy.app/teacher.`);
      setF({ school: "", seats: "30", teacherEmail: "", note: "", expires: "" }); load();
    } catch (e) { setMsg((e as Error).message); }
  };
  const teach = async (c: Code) => {
    const email = prompt(`Teacher email for ${c.code} (they log in with it at aibuilderacademy.app/teacher). Leave blank to remove.`, c.teacher_email || "");
    if (email === null) return;
    try { await api("/api/admin/class-codes", { setTeacher: { code: c.code, email } }); load(); } catch (e) { setMsg((e as Error).message); }
  };
  const off = async (code: string) => { if (!confirm(`Switch off ${code}? Students who already joined keep access.`)) return; await api("/api/admin/class-codes", { deactivate: code }).catch(() => {}); load(); };
  const inp = { minHeight: 40, font: "inherit", padding: "0 10px", borderRadius: 8, border: "1px solid var(--line2)", background: "var(--card)", color: "var(--ink)" } as const;
  return (
    <>
      <h2 style={{ fontSize: 22, marginTop: 30 }}>Schools: class codes</h2>
      <form onSubmit={create} style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
        <input style={{ ...inp, flex: "1 1 220px" }} placeholder="School name" value={f.school} onChange={(e) => setF({ ...f, school: e.target.value })} required />
        <input style={{ ...inp, width: 90 }} type="number" min={1} max={5000} value={f.seats} onChange={(e) => setF({ ...f, seats: e.target.value })} aria-label="Seats" />
        <input style={{ ...inp, flex: "1 1 200px" }} type="email" placeholder="Teacher email (sees progress)" value={f.teacherEmail} onChange={(e) => setF({ ...f, teacherEmail: e.target.value })} />
        <input style={{ ...inp, flex: "1 1 160px" }} placeholder="Note (e.g. free pilot)" value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} />
        <input style={inp} type="date" value={f.expires} onChange={(e) => setF({ ...f, expires: e.target.value })} aria-label="Expires (optional)" />
        <button className="btn red">Create code</button>
      </form>
      {msg && <p className="small" style={{ marginTop: 8 }}>{msg}</p>}
      {!codes ? null : !codes.length ? <p className="small">No class codes yet.</p> : (
        <div className="tw"><table className="restable"><thead><tr><th>Code</th><th>School</th><th>Teacher</th><th>Seats used</th><th>Note</th><th>Expires</th><th></th></tr></thead>
          <tbody>{codes.map((c) => (
            <tr key={c.code} style={{ opacity: c.active ? 1 : 0.5 }}>
              <td><code>{c.code}</code></td><td>{c.school}</td><td><button className="linkbtn" onClick={() => teach(c)}>{c.teacher_email || "Add teacher"}</button></td><td>{c.used} / {c.seats}</td><td>{c.note || ""}</td><td>{c.expires_on || ""}</td>
              <td>{c.active ? <button className="btn ghost" style={{ minHeight: 32, padding: "0 10px" }} onClick={() => off(c.code)}>Switch off</button> : "Off"}</td>
            </tr>))}</tbody></table></div>
      )}
      <h2 style={{ fontSize: 22, marginTop: 30 }}>School inquiries</h2>
      {!inq.length ? <p className="small">None yet. They arrive from aibuilderacademy.app/schools and are also emailed to you.</p> : (
        <div className="tw"><table className="restable"><thead><tr><th>When</th><th>Name</th><th>School</th><th>Students</th><th>Email</th><th>Message</th></tr></thead>
          <tbody>{inq.map((q) => (
            <tr key={q.id}><td>{q.created_at.slice(0, 10)}</td><td>{q.name}{q.role ? `, ${q.role}` : ""}</td><td>{q.school}</td><td>{q.students ?? ""}</td><td><a href={`mailto:${q.email}`}>{q.email}</a></td><td>{q.message}</td></tr>))}</tbody></table></div>
      )}
    </>
  );
}
