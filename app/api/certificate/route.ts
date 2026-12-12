import { NextResponse } from "next/server";
import { admin, userFrom } from "@/lib/server";

// Lets a certified student set the name printed on their certificate.
export async function POST(req: Request) {
  const user = await userFrom(req);
  if (!user) return NextResponse.json({ error: "Please log in." }, { status: 401 });
  const body = await req.json().catch(() => null);
  const name = String(body?.name ?? "").trim().slice(0, 60);
  if (name.length < 2) return NextResponse.json({ error: "Enter your full name." }, { status: 400 });
  const { data, error } = await admin().from("certificates").update({ name }).eq("user_id", user.id).select("id,name,issued_on").maybeSingle();
  if (error || !data) return NextResponse.json({ error: "No certificate yet." }, { status: 404 });
  return NextResponse.json({ certificate: data });
}
