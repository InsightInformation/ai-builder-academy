import { NextResponse } from "next/server";
import { admin, getTier, userFrom } from "@/lib/server";
import CUSTOM from "@/lib/custom";
import { PRO_KEYS } from "@/lib/pro";

export const dynamic = "force-dynamic";

// Personalized lessons for the logged-in student. Full-course students only.
export async function GET(req: Request) {
  const user = await userFrom(req);
  if (!user || (await getTier(user)) !== "full") return NextResponse.json({ lessons: [], pro: false });
  const { data } = await admin().from("custom_lessons").select("lesson").eq("user_id", user.id).order("created_at");
  const keys = (data || []).map((r) => r.lesson as string);
  // Pro lessons in their set order, after the student's own personalized lessons.
  const own = keys.filter((k) => !PRO_KEYS.includes(k));
  const pro = PRO_KEYS.filter((k) => keys.includes(k));
  const lessons = [...own, ...pro].map((k) => CUSTOM[k]).filter(Boolean);
  return NextResponse.json({ lessons, pro: keys.includes(PRO_KEYS[0]) });
}
