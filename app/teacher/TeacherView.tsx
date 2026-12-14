"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import { api, sb } from "@/lib/client";

type Student = { name: string; email: string; joined: string; lastActive: string | null; pagesDone: number; pages: number; testsPassed: number; tests: number; progress: number; avgBest: number | null; currentModule: number | null; certificate: string | null };
type Klass = { code: string; school: string; seats: number; used: number; active: boolean; expires_on: string | null; students: Student[] };

const day = (s: string | null) => (s ? new Date(s).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "Not yet");
const csvCell = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;

// Teacher dashboard: one table per class code, with a CSV download for gradebooks.
export default function TeacherView() {
  const router = useRouter();
  const [classes, setClasses] = useState<Klass[] | null>(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      const { data } = (await sb()?.auth.getSession()) ?? { data: { session: null } };
      if (!data.session) return router.replace("/login?mode=login&next=teacher");
      try { setClasses((await api<{ classes: Klass[] }>("/api/teacher")).classes); } catch (e) { setErr((e as Error).message); }
    })();
  }, [router]);

  const download = (k: Klass) => {
    const head = ["Name", "Email", "Progress %", "Lesson pages", "Unit tests passed", "Average best test score", "Certificate ID", "Joined", "Last active"];
    const rows = k.students.map((s) => [s.name, s.email, s.progress, `${s.pagesDone}/${s.pages}`, `${s.testsPassed}/${s.tests}`, s.avgBest ?? "", s.certificate ?? "", s.joined.slice(0, 10), s.lastActive?.slice(0, 10) ?? ""]);
    const blob = new Blob([[head, ...rows].map((r) => r.map(csvCell).join(",")).join("\n")], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${k.school.replace(/[^a-z0-9]+/gi, "-")}-${k.code}-progress.csv`;
    a.click();
  };

  return (
    <>
      <Header />
      <main className="band"><div className="wrap">
        <h1>Teacher dashboard</h1>
        <p className="small">Each student&apos;s progress through AI Builder Academy. It updates as they work. Share your class code with students; they join at <b>aibuilderacademy.app/join</b>.</p>
        {err ? <p className="err">{err}</p> : !classes ? <p className="small">Loading…</p> : !classes.length ? (
          <p>No classes are linked to this email yet. Log in with the email address you gave us for your class, or email hello@aibuilderacademy.app and we&apos;ll link it.</p>
        ) : classes.map((k) => {
          const started = k.students.filter((s) => s.pagesDone > 0).length;
          const certified = k.students.filter((s) => s.certificate).length;
          return (
            <section key={k.code} style={{ marginTop: 34 }}>
              <h2 style={{ fontSize: 22 }}>{k.school} <code style={{ fontSize: 15 }}>{k.code}</code>{!k.active && <span className="small"> (switched off)</span>}</h2>
              <div className="kpis">
                <div><span>Seats used</span><b>{k.used} / {k.seats}</b></div>
                <div><span>Started</span><b>{started}</b></div>
                <div><span>Average progress</span><b>{k.students.length ? Math.round(k.students.reduce((n, s) => n + s.progress, 0) / k.students.length) : 0}%</b></div>
                <div><span>Certificates</span><b>{certified}</b></div>
              </div>
              {!k.students.length ? <p className="small">No students have joined with this code yet.</p> : (
                <>
                  <div className="tw"><table className="restable">
                    <thead><tr><th>Student</th><th>Progress</th><th>Lessons</th><th>Unit tests</th><th>Avg score</th><th>Now on</th><th>Last active</th></tr></thead>
                    <tbody>{k.students.map((s) => (
                      <tr key={s.email}>
                        <td>{s.name || "(no name)"}<div className="small">{s.email}</div></td>
                        <td>{s.progress}%</td>
                        <td>{s.pagesDone}/{s.pages}</td>
                        <td>{s.testsPassed}/{s.tests}</td>
                        <td>{s.avgBest === null ? "–" : `${s.avgBest}%`}</td>
                        <td>{s.certificate ? "Certified" : `Module ${s.currentModule}`}</td>
                        <td>{day(s.lastActive)}</td>
                      </tr>))}</tbody>
                  </table></div>
                  <p><button className="btn ghost" onClick={() => download(k)}>Download as CSV</button></p>
                </>
              )}
            </section>
          );
        })}
      </div></main>
    </>
  );
}
