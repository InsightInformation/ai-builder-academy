import { NextResponse } from "next/server";
import { admin, getTier, progressPct, userFrom } from "@/lib/server";
import { findUser } from "@/lib/support";

// A signed-in student leaves (or updates) their review. Every change goes back to "pending" for approval.
export async function GET(req: Request) {
  const user = await userFrom(req);
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  const { data } = await admin().from("reviews").select("rating,body,display_name,consent,knows_founder,status").eq("user_id", user.id).maybeSingle();
  return NextResponse.json({ review: data ?? null, progress: await progressPct(user.id) });
}

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  if (b?.website) return NextResponse.json({ ok: true }); // bot trap: real people never fill this hidden field
  const rating = Number(b?.rating);
  const body = String(b?.body ?? "").trim();
  const display_name = String(b?.displayName ?? "").trim().replace(/\s+/g, " ");
  if (!(rating >= 1 && rating <= 5 && Number.isInteger(rating))) return NextResponse.json({ error: "Pick 1 to 5 stars." }, { status: 400 });
  if (body.length < 10 || body.length > 1200) return NextResponse.json({ error: "Write between 10 and 1,200 characters." }, { status: 400 });
  if (!display_name || display_name.length > 40) return NextResponse.json({ error: "Add the name to show, up to 40 characters." }, { status: 400 });

  // Signed in, or just an email: match the email to an existing student when there is one.
  let user = await userFrom(req);
  let email: string | null = null;
  if (!user) {
    email = String(b?.email ?? "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 200) return NextResponse.json({ error: "Enter a valid email." }, { status: 400 });
    user = (await findUser(email).catch(() => null)) ?? null;
  }
  const db = admin();
  const [pct, tier] = user ? await Promise.all([progressPct(user.id), getTier(user)]) : [0, "free" as const];
  const row = {
    rating, body, display_name, consent: !!b?.consent, knows_founder: !!b?.knowsFounder,
    progress_pct: pct, purchased: tier !== "free", status: "pending", updated_at: new Date().toISOString(),
    user_id: user?.id ?? null, email: user ? (user.email ?? email) : email,
  };
  // One review per person: update theirs if it exists.
  const existing = user
    ? (await db.from("reviews").select("id").eq("user_id", user.id).maybeSingle()).data
    : (await db.from("reviews").select("id").ilike("email", email!).maybeSingle()).data;
  const { error } = existing ? await db.from("reviews").update(row).eq("id", existing.id) : await db.from("reviews").insert(row);
  if (error) return NextResponse.json({ error: "Couldn't save your review. Try again in a minute." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
