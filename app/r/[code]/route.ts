import { NextResponse } from "next/server";

// Short referral link: /r/colton → homepage with ?ref=colton (RefCapture remembers it for 30 days).
export async function GET(req: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const c = code.toLowerCase();
  const url = new URL(/^[a-z0-9]{4,24}$/.test(c) ? `/?ref=${c}&utm_source=creator&utm_medium=referral&utm_campaign=${c}` : "/", req.url);
  return NextResponse.redirect(url, 307);
}
