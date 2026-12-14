import { NextResponse } from "next/server";
import { admin, userFrom } from "@/lib/server";
import { REDEEM_MSG, validClassCode } from "@/lib/classcode";

// A student joins a class: one class code unlocks the full course for them, while seats last.
export async function POST(req: Request) {
  const user = await userFrom(req);
  if (!user) return NextResponse.json({ error: "Create a free account first." }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const code = String(body?.code || "").trim().toUpperCase();
  if (!validClassCode(code)) return NextResponse.json({ error: REDEEM_MSG.invalid }, { status: 400 });
  const { data, error } = await admin().rpc("redeem_class_code", { p_code: code, p_user: user.id });
  if (error) {
    console.error("redeem failed:", error.message);
    return NextResponse.json({ error: "Couldn't apply the code right now. Try again in a minute." }, { status: 500 });
  }
  const status = String(data);
  if (status === "ok" || status === "already") return NextResponse.json({ ok: true, status, message: REDEEM_MSG[status] });
  return NextResponse.json({ error: REDEEM_MSG[status] || REDEEM_MSG.invalid }, { status: 400 });
}
