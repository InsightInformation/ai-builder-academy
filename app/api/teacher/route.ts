import { NextResponse } from "next/server";
import { admin, isAdmin, M, userFrom } from "@/lib/server";

// A teacher's classes: every class code whose teacher_email matches their (confirmed) login email.
// Shows each student's progress, unit tests passed, best scores and last activity. Admins see every class.
export async function GET(req: Request) {
  const user = await userFrom(req);
  if (!user) return NextResponse.json({ error: "Please log in." }, { status: 401 });
  const email = user.email?.toLowerCase();
  const confirmed = !!(user.email_confirmed_at || user.confirmed_at);
  if (!email || !confirmed) return NextResponse.json({ error: "Confirm your email address first." }, { status: 403 });
  const db = admin();

  let q = db.from("class_codes").select("code,school,seats,used,active,expires_on,teacher_email,created_at").order("created_at", { ascending: false });
  if (!isAdmin(user)) q = q.ilike("teacher_email", email);
  const { data: codes, error } = await q;
  if (error) return NextResponse.json({ error: "Teacher view isn't set up yet." }, { status: 500 });
  if (!codes?.length) return NextResponse.json({ classes: [] });

  const { data: reds } = await db.from("class_redemptions").select("user_id,code,created_at").in("code", codes.map((c) => c.code));
  const ids = [...new Set((reds || []).map((r) => r.user_id))];
  const pages = M.reduce((n, m) => n + m.ch.reduce((k, c) => k + c.pg.length, 0), 0);
  const [{ data: prog }, { data: tests }, { data: certs }, users] = await Promise.all([
    ids.length ? db.from("progress").select("user_id,data,updated_at").in("user_id", ids) : Promise.resolve({ data: [] as { user_id: string; data: unknown; updated_at: string }[] }),
    ids.length ? db.from("test_results").select("user_id,module,best,passed").in("user_id", ids) : Promise.resolve({ data: [] as { user_id: string; module: number; best: number; passed: boolean }[] }),
    ids.length ? db.from("certificates").select("user_id,id,issued_on").in("user_id", ids) : Promise.resolve({ data: [] as { user_id: string; id: string; issued_on: string }[] }),
    Promise.all(ids.map((id) => db.auth.admin.getUserById(id).then((r) => r.data.user).catch(() => null))),
  ]);
  const byId = new Map(users.filter(Boolean).map((u) => [u!.id, u!]));

  const student = (id: string, joined: string) => {
    const u = byId.get(id);
    const p = (prog || []).find((r) => r.user_id === id);
    const d = (p?.data ?? {}) as { done?: Record<string, true>; seen?: Record<string, true> };
    const done = Math.min(new Set([...Object.keys(d.done ?? {}), ...Object.keys(d.seen ?? {})]).size, pages);
    const t = (tests || []).filter((r) => r.user_id === id);
    const passed = t.filter((r) => r.passed).length;
    const meta = (u?.user_metadata ?? {}) as Record<string, unknown>;
    return {
      name: String(meta.full_name || meta.name || ""),
      email: u?.email ?? "",
      joined,
      lastActive: p?.updated_at ?? null,
      pagesDone: done,
      pages,
      testsPassed: passed,
      tests: M.length,
      progress: Math.round(((done + passed * 3) / (pages + M.length * 3)) * 100),
      avgBest: t.length ? Math.round(t.reduce((s, r) => s + r.best, 0) / t.length) : null,
      currentModule: passed >= M.length ? null : passed,
      certificate: (certs || []).find((c) => c.user_id === id)?.id ?? null,
    };
  };

  return NextResponse.json({
    classes: codes.map((c) => ({
      ...c,
      students: (reds || []).filter((r) => r.code === c.code).map((r) => student(r.user_id, r.created_at)).sort((a, b) => b.progress - a.progress),
    })),
  });
}
