import { NextResponse } from "next/server";
import { Resend } from "resend";
import { admin } from "@/lib/server";
import { SITE } from "@/lib/config";

const clean = (v: unknown, n: number) => String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, n);

// Quote / pilot request from /schools. Saved, then emailed privately to the owner.
export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  if (b?.website) return NextResponse.json({ ok: true }); // honeypot: bots fill hidden fields
  const name = clean(b?.name, 100), email = clean(b?.email, 160), school = clean(b?.school, 160), role = clean(b?.role, 100);
  const students = Math.max(0, Math.min(100000, Math.floor(Number(b?.students) || 0))) || null;
  const message = String(b?.message ?? "").trim().slice(0, 2000);
  if (!name || !school || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "Please add your name, school and a valid email." }, { status: 400 });

  const db = admin();
  const since = new Date(Date.now() - 864e5).toISOString();
  const { count } = await db.from("school_inquiries").select("id", { count: "exact", head: true }).eq("email", email).gte("created_at", since);
  if ((count ?? 0) >= 3) return NextResponse.json({ ok: true });
  const { error } = await db.from("school_inquiries").insert({ name, email, school, role, students, message });
  if (error) {
    console.error("school inquiry not saved:", error.message);
    return NextResponse.json({ error: "Couldn't send right now. Email " + SITE.contactEmail + " instead." }, { status: 500 });
  }

  // Goes to the owner's private inbox (not hello@, which the support bot answers).
  const to = (process.env.SCHOOL_INQUIRY_TO || process.env.ADMIN_EMAILS || "").split(",")[0]?.trim();
  if (to && process.env.RESEND_API_KEY) {
    const text = `New school inquiry\n\nName: ${name}\nRole: ${role || "-"}\nSchool: ${school}\nEmail: ${email}\nStudents: ${students ?? "-"}\n\n${message || "(no message)"}\n\nReply to this email to answer them directly. Create their class code at ${process.env.NEXT_PUBLIC_SITE_URL || "https://www.aibuilderacademy.app"}/admin`;
    await new Resend(process.env.RESEND_API_KEY).emails
      .send({ from: `${SITE.name} <noreply@aibuilderacademy.app>`, to, replyTo: email, subject: `School inquiry: ${school}`, text })
      .catch((e) => console.error("school inquiry email failed:", (e as Error).message));
  }
  return NextResponse.json({ ok: true });
}
