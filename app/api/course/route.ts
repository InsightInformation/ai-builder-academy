import { NextResponse } from "next/server";
import { admin, isAdmin, isEnrolled, publicCourse, userFrom } from "@/lib/server";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const user = await userFrom(req);
  // DEMO_UNLOCK is for local design previews only. Never set it on Vercel.
  const enrolled = user ? await isEnrolled(user) : process.env.DEMO_UNLOCK === "1";
  let results: Record<number, { best: number; passed: boolean }> = {};
  let certificate: { id: string; name: string; issued_on: string } | null = null;
  if (user) {
    const db = admin();
    const { data } = await db.from("test_results").select("module,best,passed").eq("user_id", user.id);
    for (const r of data || []) results[r.module] = { best: r.best, passed: r.passed };
    const { data: cert } = await db.from("certificates").select("id,name,issued_on").eq("user_id", user.id).maybeSingle();
    certificate = cert;
  }
  return NextResponse.json({
    course: publicCourse(enrolled),
    enrolled,
    admin: user ? isAdmin(user) : false,
    results,
    certificate,
  });
}
