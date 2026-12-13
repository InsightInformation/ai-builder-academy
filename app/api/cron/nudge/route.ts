import { NextResponse } from "next/server";
import { Resend } from "resend";
import { admin, M } from "@/lib/server";
import { SITE } from "@/lib/config";
import { unsubSig } from "@/lib/unsub";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.aibuilderacademy.app";
const DAY = 864e5;

type Prog = { done?: Record<string, true>; plan?: { days: number[]; time: string } };

// Daily (Vercel Cron): a friendly nudge to students who went quiet. Sent once at 3 days and once at 10 days
// of inactivity, and once to sign-ups who never started. Never to finished students or anyone who unsubscribed.
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!process.env.RESEND_API_KEY) return NextResponse.json({ error: "Email not configured" }, { status: 500 });

  const db = admin();
  const resend = new Resend(process.env.RESEND_API_KEY);
  const { data: page } = await db.auth.admin.listUsers({ page: 1, perPage: 1000 });
  const users = page?.users ?? [];
  const { data: progress } = await db.from("progress").select("user_id,data,updated_at");
  const { data: certs } = await db.from("certificates").select("user_id");
  const certified = new Set((certs ?? []).map((c) => c.user_id));
  const byUser = new Map((progress ?? []).map((p) => [p.user_id, p]));
  const totalPages = M.reduce((n, m) => n + m.ch.reduce((k, c) => k + c.pg.length, 0), 0);

  const now = Date.now();
  let sent = 0;
  for (const u of users) {
    if (!u.email || !u.email_confirmed_at || certified.has(u.id) || u.user_metadata?.no_emails) continue;
    const row = byUser.get(u.id);
    const last = new Date(row?.updated_at ?? u.created_at).getTime();
    const idle = Math.floor((now - last) / DAY);
    const started = !!row && Object.keys((row.data as Prog)?.done ?? {}).length > 0;
    const due = started ? idle === 3 || idle === 10 : idle === 1 || idle === 4;
    if (!due) continue;

    const first = String(u.user_metadata?.full_name || u.user_metadata?.name || "").split(" ")[0];
    const done = Object.keys((row?.data as Prog)?.done ?? {}).length;
    const pct = Math.round((done / totalPages) * 100);
    const plan = (row?.data as Prog)?.plan;
    const unsub = `${SITE_URL}/api/unsubscribe?u=${u.id}&s=${unsubSig(u.id)}`;
    const subject = started ? (idle === 3 ? "Your next lesson is ready" : "Pick up where you left off") : "Your first live web page is about an hour away";
    const lines = started
      ? [
          `${first ? `Hi ${first},` : "Hi,"}`,
          `You've worked through ${done} lesson page${done === 1 ? "" : "s"} so far${pct ? ` (about ${pct}% of the lessons)` : ""}. Your next lesson takes about 10 minutes, and your progress is saved right where you left it.`,
          plan ? `Your study plan says ${plan.time} on your study days. Even one short lesson keeps your momentum going.` : "A short lesson today keeps your momentum going.",
          `Continue here: ${SITE_URL}/learn`,
        ]
      : [
          `${first ? `Hi ${first},` : "Hi,"}`,
          "Module 0 walks you through building and publishing a real web page, step by step, in about an hour. No coding experience needed.",
          `Start here: ${SITE_URL}/learn`,
        ];
    const text = `${lines.join("\n\n")}\n\n— AI Builder Academy\n\nDon't want these reminders? Unsubscribe: ${unsub}`;
    const html = `<div style="font:15px/1.6 -apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#0c0d10;max-width:560px">${lines
      .map((l) => (l.includes(`${SITE_URL}/learn`) ? `<p><a href="${SITE_URL}/learn" style="display:inline-block;background:#0c0d10;color:#fff;padding:12px 18px;border-radius:8px;text-decoration:none;font-weight:600">${started ? "Continue learning" : "Start Module 0"}</a></p>` : `<p>${l}</p>`))
      .join("")}<p>— AI Builder Academy</p><p style="font-size:12px;color:#5d6672">You're getting this because you have an AI Builder Academy account. <a href="${unsub}" style="color:#5d6672">Unsubscribe from reminders</a>.</p></div>`;
    const { error } = await resend.emails.send({
      from: `${SITE.name} <noreply@aibuilderacademy.app>`, replyTo: SITE.contactEmail, to: u.email, subject, text, html,
      headers: { "List-Unsubscribe": `<${unsub}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
    });
    if (!error) sent++;
  }
  return NextResponse.json({ sent });
}
