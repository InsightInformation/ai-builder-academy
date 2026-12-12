import { NextResponse } from "next/server";
import { isEnrolled, userFrom } from "@/lib/server";
import { PACKS } from "@/lib/resources";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const user = await userFrom(req);
  if (!user) return NextResponse.json({ error: "Please log in." }, { status: 401 });
  if (!(await isEnrolled(user))) return NextResponse.json({ error: "Enroll to unlock the resource packs." }, { status: 403 });
  return NextResponse.json({ packs: PACKS });
}
