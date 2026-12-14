import { NextResponse } from "next/server";
import { admin, isAdmin, userFrom } from "@/lib/server";

// Admin: the tutor safety log (crisis mentions from anyone; personal info and mature topics from students under 18).
export async function GET(req: Request) {
  const user = await userFrom(req);
  if (!user || !isAdmin(user)) return NextResponse.json({ error: "Admins only." }, { status: 403 });
  const db = admin();
  const { data, error } = await db.from("tutor_flags").select("*").order("created_at", { ascending: false }).limit(100);
  if (error) return NextResponse.json({ error: "Run supabase/migration-teachers.sql in Supabase first." }, { status: 500 });
  const ids = [...new Set((data || []).map((f) => f.user_id))];
  const users = await Promise.all(ids.map((id) => db.auth.admin.getUserById(id).then((r) => r.data.user).catch(() => null)));
  const email = new Map(users.filter(Boolean).map((u) => [u!.id, u!.email ?? ""]));
  return NextResponse.json({ flags: (data || []).map((f) => ({ ...f, email: email.get(f.user_id) ?? "" })) });
}

export async function POST(req: Request) {
  const user = await userFrom(req);
  if (!user || !isAdmin(user)) return NextResponse.json({ error: "Admins only." }, { status: 403 });
  const b = await req.json().catch(() => ({}));
  const id = Number(b?.reviewed);
  if (!Number.isInteger(id)) return NextResponse.json({ error: "Bad request." }, { status: 400 });
  const { error } = await admin().from("tutor_flags").update({ reviewed: true }).eq("id", id);
  return error ? NextResponse.json({ error: "Couldn't update." }, { status: 500 }) : NextResponse.json({ ok: true });
}
