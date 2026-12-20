import { NextResponse } from "next/server";
import { admin, isAdmin, userFrom } from "@/lib/server";

export async function GET(req: Request) {
  const user = await userFrom(req);
  if (!user || !isAdmin(user)) return NextResponse.json({ error: "Admins only." }, { status: 403 });
  const { data, error } = await admin().from("reviews").select("id,email,user_id,rating,body,display_name,consent,knows_founder,progress_pct,purchased,status,created_at").order("created_at", { ascending: false }).limit(200);
  if (error) return NextResponse.json({ error: "Run supabase/migration-reviews.sql in Supabase first." }, { status: 500 });
  return NextResponse.json({ reviews: data });
}

export async function POST(req: Request) {
  const user = await userFrom(req);
  if (!user || !isAdmin(user)) return NextResponse.json({ error: "Admins only." }, { status: 403 });
  const b = await req.json().catch(() => ({}));
  if (typeof b?.id === "string" && typeof b?.knowsFounder === "boolean") {
    const { error } = await admin().from("reviews").update({ knows_founder: b.knowsFounder }).eq("id", b.id);
    return error ? NextResponse.json({ error: "Couldn't update." }, { status: 500 }) : NextResponse.json({ ok: true });
  }
  const status = b?.status;
  if (typeof b?.id !== "string" || !["approved", "hidden", "pending"].includes(status)) return NextResponse.json({ error: "Bad request." }, { status: 400 });
  // Only reviews the student agreed to share can be published.
  const q = admin().from("reviews").update({ status }).eq("id", b.id);
  const { error } = await (status === "approved" ? q.eq("consent", true) : q);
  return error ? NextResponse.json({ error: "Couldn't update." }, { status: 500 }) : NextResponse.json({ ok: true });
}
