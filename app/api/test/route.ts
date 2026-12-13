import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { admin, getTier, isAdmin, M, openModules, PASS, userFrom } from "@/lib/server";
import { SITE } from "@/lib/config";

export async function POST(req: Request) {
  const user = await userFrom(req);
  if (!user) return NextResponse.json({ error: "Please log in to take unit tests." }, { status: 401 });

  const body = await req.json().catch(() => null);
  const mod = Number(body?.module);
  const answers = body?.answers as Record<string, number> | undefined;
  if (!Number.isInteger(mod) || mod < 0 || mod >= M.length || !answers) {
    return NextResponse.json({ error: "Invalid test submission." }, { status: 400 });
  }

  const db = admin();
  const tier = await getTier(user);
  if (mod >= openModules(tier)) return NextResponse.json({ error: tier === "starter" ? "Upgrade to the full academy to unlock this module." : "Enroll to unlock this module." }, { status: 403 });

  // Modules unlock in order: the previous unit test must be passed (admins can skip ahead).
  if (mod > 0 && !isAdmin(user)) {
    const { data: prev } = await db.from("test_results").select("passed").eq("user_id", user.id).eq("module", mod - 1).maybeSingle();
    if (!prev?.passed) return NextResponse.json({ error: `Pass the Module ${mod - 1} unit test first.` }, { status: 403 });
  }

  const adminUser = isAdmin(user);
  const { data: old } = await db.from("test_results").select("best,passed,attempts,updated_at").eq("user_id", user.id).eq("module", mod).maybeSingle();

  if (!adminUser) {
    // Every lesson page in the module must be completed (knowledge check answered correctly) first.
    const { data: row } = await db.from("progress").select("data").eq("user_id", user.id).maybeSingle();
    const done = ((row?.data as { done?: Record<string, true> } | null)?.done) ?? {};
    const missing = M[mod].ch.some((c, ci) => c.pg.some((_, pi) => !done[`m${mod}c${ci}p${pi}`]));
    if (missing) return NextResponse.json({ error: `Finish every lesson in Module ${mod} before taking its unit test.` }, { status: 403 });

    // After a failed attempt, wait before retaking (stops guess-and-retry).
    if (old && !old.passed && old.updated_at) {
      const waitMs = SITE.retakeMinutes * 60_000 - (Date.now() - new Date(old.updated_at).getTime());
      if (waitMs > 0) {
        const mins = Math.ceil(waitMs / 60_000);
        return NextResponse.json({ error: `Review the lessons, then retake the test in ${mins} minute${mins === 1 ? "" : "s"}.`, retryInMinutes: mins }, { status: 429 });
      }
    }
  }

  const qs = M[mod].x;
  const correct = qs.map((q) => q.a);
  const right = qs.filter((q, i) => Number(answers[i]) === q.a).length;
  const score = Math.round((right / qs.length) * 100);
  const passed = score >= PASS * 100;

  await db.from("test_results").upsert({
    user_id: user.id,
    module: mod,
    best: Math.max(old?.best ?? 0, score),
    passed: (old?.passed ?? false) || passed,
    attempts: (old?.attempts ?? 0) + 1,
    updated_at: new Date().toISOString(),
  });

  // Issue the certificate once every module is passed.
  let certificateId: string | null = null;
  const { data: all } = await db.from("test_results").select("module,passed").eq("user_id", user.id);
  const allPassed = M.every((_, i) => all?.some((r) => r.module === i && r.passed));
  if (allPassed) {
    const { data: existing } = await db.from("certificates").select("id").eq("user_id", user.id).maybeSingle();
    if (existing) certificateId = existing.id;
    else {
      certificateId = "AIB-" + randomBytes(5).toString("hex").toUpperCase();
      const meta = user.user_metadata || {};
      const name = String(meta.full_name || meta.name || "AI Builder Academy Graduate").slice(0, 60);
      await db.from("certificates").insert({ id: certificateId, user_id: user.id, name });
    }
  }

  // Reveal correct answers only once passed, so a failed attempt can't be used to copy answers.
  const wrong = qs.map((q, i) => Number(answers[i]) !== q.a);
  return NextResponse.json({ score, right, total: qs.length, passed, wrong, correct: passed ? correct : null, certificateId });
}
