import { NextResponse } from "next/server";
import { admin, isAdmin, userFrom } from "@/lib/server";
import { newClassCode } from "@/lib/classcode";

// Admin: list class codes, create one, or switch one off.
export async function GET(req: Request) {
  const user = await userFrom(req);
  if (!user || !isAdmin(user)) return NextResponse.json({ error: "Admins only." }, { status: 403 });
  const db = admin();
  const { data, error } = await db.from("class_codes").select("*").order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: "Run supabase/migration-schools.sql in Supabase first." }, { status: 500 });
  const { data: inq } = await db.from("school_inquiries").select("*").order("created_at", { ascending: false }).limit(50);
  return NextResponse.json({ codes: data, inquiries: inq || [] });
}

export async function POST(req: Request) {
  const user = await userFrom(req);
  if (!user || !isAdmin(user)) return NextResponse.json({ error: "Admins only." }, { status: 403 });
  const b = await req.json().catch(() => ({}));
  const db = admin();
  if (b?.setTeacher) {
    const t = String(b.setTeacher.email || "").trim().toLowerCase();
    if (t && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t)) return NextResponse.json({ error: "Enter a valid teacher email." }, { status: 400 });
    const { error } = await db.from("class_codes").update({ teacher_email: t || null }).eq("code", String(b.setTeacher.code));
    return error ? NextResponse.json({ error: "Run supabase/migration-teachers.sql first." }, { status: 500 }) : NextResponse.json({ ok: true });
  }
  if (b?.deactivate) {
    const { error } = await db.from("class_codes").update({ active: false }).eq("code", String(b.deactivate));
    return error ? NextResponse.json({ error: "Couldn't update." }, { status: 500 }) : NextResponse.json({ ok: true });
  }
  const school = String(b?.school || "").trim().slice(0, 120);
  const seats = Math.floor(Number(b?.seats));
  const note = String(b?.note || "").trim().slice(0, 200) || null;
  const expires = /^\d{4}-\d{2}-\d{2}$/.test(String(b?.expires || "")) ? String(b.expires) : null;
  const teacher = String(b?.teacherEmail || "").trim().toLowerCase();
  if (teacher && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(teacher)) return NextResponse.json({ error: "Enter a valid teacher email." }, { status: 400 });
  if (!school || !(seats >= 1 && seats <= 5000)) return NextResponse.json({ error: "Enter a school name and 1–5000 seats." }, { status: 400 });
  for (let i = 0; i < 5; i++) {
    const code = newClassCode();
    const { error } = await db.from("class_codes").insert({ code, school, seats, note, expires_on: expires, ...(teacher ? { teacher_email: teacher } : {}) });
    if (!error) return NextResponse.json({ code });
    if (!/duplicate/i.test(error.message)) return NextResponse.json({ error: "Run supabase/migration-schools.sql in Supabase first." }, { status: 500 });
  }
  return NextResponse.json({ error: "Try again." }, { status: 500 });
}
