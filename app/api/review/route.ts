import { NextResponse } from "next/server";
import { admin, getTier, progressPct, userFrom } from "@/lib/server";

// A signed-in student leaves (or updates) their review. Every change goes back to "pending" for approval.
export async function GET(req: Request) {
  const user = await userFrom(req);
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  const { data } = await admin().from("reviews").select("rating,body,display_name,consent,knows_founder,status").eq("user_id", user.id).maybeSingle();
  return NextResponse.json({ review: data ?? null, progress: await progressPct(user.id) });
}

export async function POST(req: Request) {
  const user = await userFrom(req);
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  const rating = Number(b?.rating);
  const body = String(b?.body ?? "").trim();
  const display_name = String(b?.displayName ?? "").trim().replace(/\s+/g, " ");
  if (!(rating >= 1 && rating <= 5 && Number.isInteger(rating))) return NextResponse.json({ error: "Pick 1 to 5 stars." }, { status: 400 });
  if (body.length < 10 || body.length > 1200) return NextResponse.json({ error: "Write between 10 and 1,200 characters." }, { status: 400 });
  if (!display_name || display_name.length > 40) return NextResponse.json({ error: "Add the name to show, up to 40 characters." }, { status: 400 });
  const [pct, tier] = await Promise.all([progressPct(user.id), getTier(user)]);
  const { error } = await admin().from("reviews").upsert({
    user_id: user.id, rating, body, display_name, consent: !!b?.consent, knows_founder: !!b?.knowsFounder,
    progress_pct: pct, purchased: tier !== "free", status: "pending", updated_at: new Date().toISOString(),
  }, { onConflict: "user_id" });
  if (error) return NextResponse.json({ error: "Couldn't save your review. Try again in a minute." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
