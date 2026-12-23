import { NextResponse } from "next/server";
import { admin, getTier, userFrom } from "@/lib/server";
import CUSTOM from "@/lib/custom";

export const dynamic = "force-dynamic";

// Personalized lessons for the logged-in student. Full-course students only.
export async function GET(req: Request) {
  const user = await userFrom(req);
  if (!user || (await getTier(user)) !== "full") return NextResponse.json({ lessons: [] });
  const { data } = await admin().from("custom_lessons").select("lesson").eq("user_id", user.id).order("created_at");
  const lessons = (data || []).map((r) => CUSTOM[r.lesson]).filter(Boolean);
  return NextResponse.json({ lessons });
}
