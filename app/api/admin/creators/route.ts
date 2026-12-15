import { NextResponse } from "next/server";
import { admin, isAdmin, userFrom } from "@/lib/server";
import { creatorCode, inviteToken, validCode } from "@/lib/creator";

export const dynamic = "force-dynamic";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.aibuilderacademy.app";

// Admin: make a creator invite link. Body { handle, rate }. Returns the invite to send and the creator's future share link.
export async function POST(req: Request) {
  const user = await userFrom(req);
  if (!user || !isAdmin(user)) return NextResponse.json({ error: "Admins only." }, { status: 403 });
  const body = await req.json().catch(() => ({}));
  const code = creatorCode(String(body?.handle || ""));
  const rate = Math.round(Number(body?.rate));
  if (!validCode(code)) return NextResponse.json({ error: "Use a name of 4 to 24 letters or numbers." }, { status: 400 });
  if (!(rate >= 1 && rate <= 60)) return NextResponse.json({ error: "Commission must be 1 to 60%." }, { status: 400 });
  const { data: taken } = await admin().from("referrers").select("user_id").eq("code", code).maybeSingle();
  if (taken) return NextResponse.json({ error: `Someone already has the link name "${code}".` }, { status: 409 });
  return NextResponse.json({ code, rate, invite: `${SITE_URL}/creators?invite=${inviteToken(code, rate)}`, share: `aibuilderacademy.app/r/${code}` });
}
