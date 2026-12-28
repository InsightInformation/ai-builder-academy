import { NextResponse } from "next/server";
import { Resend } from "resend";
import { admin, isAdmin, M } from "@/lib/server";
import { deadlineMail, freeSequence, guestCartMail, proOfferMail, render, starterSequence } from "@/lib/emails";
import { PRO_KEYS, dollars, proUpgradeCents } from "@/lib/pro";
import { SITE } from "@/lib/config";
import { unsubSig } from "@/lib/unsub";
import { buyPath } from "@/lib/buy";
import { SALE, saleActive } from "@/lib/sale";
import Stripe from "stripe";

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
  const { data: enr } = await db.from("enrollments").select("user_id,paid,tier,created_at");
  const enrolled = new Map((enr ?? []).map((e) => [e.user_id, e]));
  const { data: proRows } = await db.from("custom_lessons").select("user_id").eq("lesson", PRO_KEYS[0]);
  const pros = new Set((proRows ?? []).map((r) => r.user_id));
  const byUser = new Map((progress ?? []).map((p) => [p.user_id, p]));
  const totalPages = M.reduce((n, m) => n + m.ch.reduce((k, c) => k + c.pg.length, 0), 0);

  const now = Date.now();
  let sent = 0;

  // Abandoned checkout: started paying in the last 2 days, didn't finish, hasn't bought since. One reminder per person, ever.
  const carts = new Map<string, "starter" | "full">();
  const guestCarts = new Map<string, string>(); // email -> link back to checkout
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  if (key) {
    try {
      const list = await new Stripe(key).checkout.sessions.list({ created: { gte: Math.floor((now - 2 * DAY) / 1000) }, limit: 100 });
      const paidEmails = new Set(list.data.filter((x) => x.payment_status === "paid").map((x) => (x.customer_details?.email || "").toLowerCase()).filter(Boolean));
      for (const x of list.data) {
        const em = (x.customer_details?.email || "").toLowerCase();
        if (x.client_reference_id || x.metadata?.guest !== "1" || x.payment_status === "paid" || !em || paidEmails.has(em)) continue;
        if (now - x.created * 1000 < 3 * 3600e3) continue;
        guestCarts.set(em, x.after_expiration?.recovery?.url || `${SITE_URL}/api/buy-now?from=/startup`);
      }
      const paidUsers = new Set(list.data.filter((x) => x.payment_status === "paid").map((x) => x.client_reference_id));
      for (const x of list.data) {
        const plan = x.metadata?.plan;
        const old = now - x.created * 1000 > 3 * 3600e3;
        if (!x.client_reference_id || paidUsers.has(x.client_reference_id) || x.payment_status === "paid" || !old) continue;
        if (plan === "starter" || plan === "full" || plan === "upgrade") carts.set(x.client_reference_id, plan === "starter" ? "starter" : "full");
      }
    } catch (e) {
      console.error("cart check failed:", (e as Error).message);
    }
  }
  // Guest checkouts (from the ad pages): one reminder per email, ever. Skipped if that email already bought.
  if (guestCarts.size) {
    const { data: done } = await db.from("guest_cart_nudges").select("email");
    const already = new Set((done ?? []).map((r) => r.email));
    const buyerEmails = new Set(users.filter((u) => enrolled.get(u.id)?.paid).map((u) => (u.email || "").toLowerCase()));
    for (const [em, url] of guestCarts) {
      if (already.has(em) || buyerEmails.has(em)) continue;
      const mail = guestCartMail();
      const optOut = `mailto:${SITE.contactEmail}?subject=unsubscribe`;
      const r = render(mail, SITE_URL, optOut);
      const text = r.text.replace(`${SITE_URL}${mail.cta.path}`, url);
      const html = r.html.replace(`${SITE_URL}${mail.cta.path}`, url).replace("You're getting this because you have an AI Builder Academy account.", "You're getting this because you started a checkout with this email.");
      const { error } = await resend.emails.send({
        from: `${SITE.name} <noreply@aibuilderacademy.app>`, replyTo: SITE.contactEmail, to: em, subject: mail.subject, text, html,
        headers: { "List-Unsubscribe": `<${optOut}>` },
      });
      if (!error) { sent++; await db.from("guest_cart_nudges").insert({ email: em }); }
    }
  }

  // New Year sale deadline: Dec 28 and Dec 31 (Eastern), one email each to everyone who hasn't bought the full course.
  const etDay = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", month: "2-digit", day: "2-digit" }).format(new Date(now));
  const deadline: "d28" | "d31" | null = saleActive(now) ? (etDay === "12/28" ? "d28" : etDay === "12/31" ? "d31" : null) : null;

  for (const u of users) {
    // Unconfirmed = asked for the free lesson by email (on /free or the save-progress form) but hasn't opened the link yet.
    // They still get the sales follow-ups below, which carry an unsubscribe link; idle nudges stay confirmed-only.
    if (!u.email || certified.has(u.id) || u.user_metadata?.no_emails) continue;
    if (isAdmin(u)) continue;
    const row = byUser.get(u.id);
    const unsubUrl = `${SITE_URL}/api/unsubscribe?u=${u.id}&s=${unsubSig(u.id)}`;
    const firstName = String(u.user_metadata?.full_name || u.user_metadata?.name || "").split(" ")[0];
    const e = enrolled.get(u.id);
    const tier = e?.paid ? "full" : e?.tier === "starter" ? "starter" : "free";
    const cart = carts.get(u.id);
    const cartDue = cart && !u.user_metadata?.cart_nudged && !(cart === "starter" ? tier !== "free" : tier === "full");
    if (cartDue) {
      const label = cart === "starter" ? `Starter (${SITE.starterPrice})` : "the full course";
      const mail = {
        subject: "Your checkout is still open",
        lines: [
          firstName ? `Hi ${firstName},` : "Hi,",
          `You started checking out for ${label} but didn't finish. No problem: the button below takes you straight back to it.`,
          `${SITE.refundShort}, so you can try it with no risk. If something went wrong at checkout, just reply and we'll sort it out.`,
        ],
        cta: { label: "Finish checkout", path: buyPath(u.id, cart) },
      };
      const { text, html } = render(mail, SITE_URL, unsubUrl);
      const { error } = await resend.emails.send({
        from: `${SITE.name} <noreply@aibuilderacademy.app>`, replyTo: SITE.contactEmail, to: u.email, subject: mail.subject, text, html,
        headers: { "List-Unsubscribe": `<${unsubUrl}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
      });
      if (!error) {
        sent++;
        await db.auth.admin.updateUserById(u.id, { user_metadata: { ...u.user_metadata, cart_nudged: true } });
      }
      continue;
    }
    // Sale deadline day: this replaces the normal follow-up (still one email per person per day).
    // Brand-new sign-ups (under 2 days) are mid-welcome-emails, so they skip the Dec 28 reminder; everyone gets the last-day one.
    const newbie = now - new Date(u.created_at).getTime() < 2 * DAY;
    if (deadline && tier !== "full" && !u.user_metadata?.[`sale_${deadline}`] && !(deadline === "d28" && newbie)) {
      const mail = deadlineMail(deadline, firstName);
      mail.cta = { ...mail.cta, path: buyPath(u.id, "full") };
      const { text, html } = render(mail, SITE_URL, unsubUrl);
      const { error } = await resend.emails.send({
        from: `${SITE.name} <noreply@aibuilderacademy.app>`, replyTo: SITE.contactEmail, to: u.email, subject: mail.subject, text, html,
        headers: { "List-Unsubscribe": `<${unsubUrl}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
      });
      if (!error) {
        sent++;
        await db.auth.admin.updateUserById(u.id, { user_metadata: { ...u.user_metadata, [`sale_${deadline}`]: true } });
      }
      continue;
    }
    // Pro upgrade offer: once, to full-course students without Pro.
    if (tier === "full" && !pros.has(u.id) && !u.user_metadata?.pro_offer) {
      const mail = proOfferMail(firstName, dollars(proUpgradeCents("full")));
      const { text, html } = render(mail, SITE_URL, unsubUrl);
      const { error } = await resend.emails.send({
        from: `${SITE.name} <noreply@aibuilderacademy.app>`, replyTo: SITE.contactEmail, to: u.email, subject: mail.subject, text, html,
        headers: { "List-Unsubscribe": `<${unsubUrl}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
      });
      if (!error) {
        sent++;
        await db.auth.admin.updateUserById(u.id, { user_metadata: { ...u.user_metadata, pro_offer: true } });
      }
      continue;
    }
    // Sales follow-ups first (at most one email per person per day).
    const ageDays = Math.floor((now - new Date(u.created_at).getTime()) / DAY);
    const doneKeys = Object.keys((row?.data as Prog)?.done ?? {});
    const seq =
      tier === "free"
        ? freeSequence(ageDays, firstName, doneKeys.length > 0)
        : tier === "starter" && e?.created_at
          ? starterSequence(Math.floor((now - new Date(e.created_at).getTime()) / DAY), firstName)
          : null;
    if (seq) {
      // Buy buttons become one-click signed links straight to Stripe (no sign-in step).
      const p = seq.cta.path;
      if (p.startsWith("/learn?enroll=")) seq.cta = { ...seq.cta, path: buyPath(u.id, p.includes("starter") ? "starter" : "full") };
      // New Year launch sale: add one honest line to every sales email while it runs.
      if (p.startsWith("/learn?enroll=") && saleActive()) seq.lines = [...seq.lines, `New Year launch: the full course is ${SALE.full} (normally $97) until ${SALE.endsLabel}, with a 30-day money-back guarantee, no questions asked.`];
      const { text, html } = render(seq, SITE_URL, unsubUrl);
      const { error } = await resend.emails.send({
        from: `${SITE.name} <noreply@aibuilderacademy.app>`, replyTo: SITE.contactEmail, to: u.email, subject: seq.subject, text, html,
        headers: { "List-Unsubscribe": `<${unsubUrl}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
      });
      if (!error) sent++;
      continue;
    }
    if (!u.email_confirmed_at) continue;
    const last = new Date(row?.updated_at ?? u.created_at).getTime();
    const idle = Math.floor((now - last) / DAY);
    const started = !!row && Object.keys((row.data as Prog)?.done ?? {}).length > 0;
    const due = started ? idle === 3 || idle === 10 : tier === "free" ? idle === 1 : idle === 1 || idle === 4;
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
