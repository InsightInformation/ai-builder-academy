import { NextResponse } from "next/server";
import { admin, progressPct } from "@/lib/server";
import {
  cleanBody, decide, findUser, hasCertificate, plainText, isSystemSender, MAX_REPLIES_PER_DAY, notifyOwner, parseAddress, planName,
  purchasesFor, replyTo, resend, shouldIgnore, signRefund, SITE_URL, studentContext,
} from "@/lib/support";
import { SITE } from "@/lib/config";

export const maxDuration = 60;

// Resend calls this for every email that reaches hello@ (Zoho forwards a copy to Resend's inbound address).
// The AI answers, refunds wait for the owner's one-click approval, and risky emails go to the owner.
export async function POST(req: Request) {
  const secret = process.env.RESEND_WEBHOOK_SECRET?.trim();
  if (!secret || !process.env.RESEND_API_KEY) return NextResponse.json({ error: "Not configured" }, { status: 500 });

  const raw = await req.text();
  let event: { type: string; data: { email_id: string } };
  try {
    event = resend().webhooks.verify({
      payload: raw,
      headers: { id: req.headers.get("svix-id") || "", timestamp: req.headers.get("svix-timestamp") || "", signature: req.headers.get("svix-signature") || "" },
      webhookSecret: secret,
    }) as typeof event;
  } catch {
    return NextResponse.json({ error: "Bad signature" }, { status: 400 });
  }
  if (event.type !== "email.received") return NextResponse.json({ ok: true });

  const db = admin();
  const id = event.data.email_id;

  // Process each email once, even if Resend retries the webhook.
  const { error: dup } = await db.from("support_emails").insert({ id, status: "processing" });
  if (dup) return NextResponse.json({ ok: true, duplicate: true });

  const done = (fields: Record<string, unknown>) => db.from("support_emails").update(fields).eq("id", id);

  try {
    const { data: mail, error } = await resend().emails.receiving.get(id);
    if (error || !mail) throw new Error(error?.message || "Could not load email");

    const sender = parseAddress(mail.reply_to?.[0] || mail.from);
    const fromName = parseAddress(mail.headers?.from || mail.from).name;
    const subject = mail.subject || "(no subject)";
    const full = plainText(mail.text, mail.html);
    const body = cleanBody(full);
    await done({ sender: sender.email, subject });

    // Verification codes and service notices: straight to the owner, no AI reply.
    if (isSystemSender(sender.email)) {
      await notifyOwner(`Service email: ${subject}`, `From: ${mail.from}\nSubject: ${subject}\n\n${full.slice(0, 8000)}`);
      return NextResponse.json(await done({ status: "forwarded-system" }));
    }
    if (shouldIgnore(sender.email, mail.headers)) return NextResponse.json(await done({ status: "ignored-auto" }));

    // Only hello@ gets AI replies. Mail sent to another address on our domain (e.g. outreach@, where
    // schools reply to the owner's personal outreach) stays in Zoho for a human; no bot answer.
    const h = (mail.headers || {}) as Record<string, string | string[] | undefined>;
    const rcpt = [h.to, h.To, h.cc, h.Cc].flat().filter(Boolean).join(",").toLowerCase();
    if (rcpt.includes("@aibuilderacademy.app") && !rcpt.includes("hello@aibuilderacademy.app")) {
      return NextResponse.json(await done({ status: "ignored-not-hello" }));
    }

    // Cap AI replies per sender per day.
    const since = new Date(Date.now() - 864e5).toISOString();
    const { count } = await db.from("support_emails").select("id", { count: "exact", head: true })
      .eq("sender", sender.email).in("status", ["answered", "refund-requested", "refund-not-found", "refund-expired", "refund-over-progress", "escalated"]).gte("created_at", since);
    if ((count ?? 0) >= MAX_REPLIES_PER_DAY) return NextResponse.json(await done({ status: "rate-limited" }));

    const account = await studentContext(sender.email);
    const d = await decide({ name: fromName, address: sender.email, subject, body, account });

    if (d.category === "ignore") return NextResponse.json(await done({ status: "ignored-ai" }));

    if (d.category === "answer" && d.reply) {
      await replyTo(sender.email, subject, mail.message_id, d.reply);
      return NextResponse.json(await done({ status: "answered" }));
    }

    if (d.category === "refund") {
      const all = await purchasesFor(sender.email);
      const open = all.filter((p) => !p.refunded);
      const eligible = open.filter((p) => Date.now() - p.created <= SITE.refundDays * 864e5);
      const first = fromName.split(" ")[0];
      const hi = first ? `Hi ${first},\n\n` : "Hi,\n\n";

      if (!all.length) {
        await replyTo(sender.email, subject, mail.message_id, `${hi}We'd be glad to help with a refund, but we couldn't find a purchase under this email address. Please reply from the email you used at checkout, or include the email address on your Stripe receipt, and we'll take care of it.`);
        return NextResponse.json(await done({ status: "refund-not-found" }));
      }
      if (!eligible.length) {
        await replyTo(sender.email, subject, mail.message_id, open.length
          ? `${hi}Thanks for reaching out. Our refund policy covers requests made within ${SITE.refundDays} days of purchase, and your purchase is outside that window, so we're not able to refund it (full policy: ${SITE_URL}/refunds). Your access stays active for life. If something in the course isn't working for you, reply and tell us what you're stuck on and we'll help.`
          : `${hi}Good news: your purchase has already been refunded. Depending on your bank, it can take 5–10 business days to appear on your statement.`);
        await notifyOwner(`Refund request outside ${SITE.refundDays} days (FYI)`, `${sender.email} asked for a refund. Purchases: ${all.map((p) => `${planName(p.plan)} $${p.amount} on ${new Date(p.created).toDateString()}${p.refunded ? " (refunded)" : ""}`).join("; ")}.\nThe assistant explained the policy. No action needed.\n\nTheir message:\n${body}`);
        return NextResponse.json(await done({ status: "refund-expired" }));
      }

      // Progress rule: refunds only before the student has completed refundMaxPct% (or earned the certificate).
      const user = await findUser(sender.email);
      const pct = user ? await progressPct(user.id) : 0;
      const certified = user ? await hasCertificate(user.id) : false;
      if (pct >= SITE.refundMaxPct) { // no progress limit since the 30-day guarantee (refundMaxPct 101)
        await replyTo(sender.email, subject, mail.message_id, `${hi}Thanks for reaching out. Our refund policy covers requests made within ${SITE.refundDays} days of purchase while less than ${SITE.refundMaxPct}% of the course is complete${certified ? ", and before the certificate is earned" : ""}. Your account shows ${pct}% complete${certified ? " and a certificate issued" : ""}, so this purchase isn't eligible for a refund. The full policy is at ${SITE_URL}/refunds.\n\nIf something in the course isn't working or you're stuck, reply and tell us what's happening. We'll fix it or help you get unstuck, and if we can't fix a real problem with the course, we'll refund you.`);
        await notifyOwner(`Refund declined automatically (${pct}% complete)`, `${sender.email} asked for a refund within ${SITE.refundDays} days but is ${pct}% through the course${certified ? " and certified" : ""}. The assistant explained the policy and offered help. No action needed.\n\nTheir message:\n${body}`);
        return NextResponse.json(await done({ status: "refund-over-progress" }));
      }

      await replyTo(sender.email, subject, mail.message_id, `${hi}No problem. Your refund request is in: your purchase is within ${SITE.refundDays} days and you've completed ${pct}% of the course, so it qualifies under our refund policy. You'll get a confirmation email as soon as it's processed (usually within 1 business day). Your course access will be removed once the refund goes through.\n\nIf there's anything we could have done better, we'd genuinely like to hear it.`);
      const exp = Date.now() + 7 * 864e5;
      const links = eligible.map((p) => {
        const url = `${SITE_URL}/api/support/refund?s=${encodeURIComponent(p.session)}&e=${exp}&sig=${signRefund(p.session, exp)}`;
        return { p, url };
      });
      const text = `${sender.email} asked for a refund. Progress: ${pct}% (limit ${SITE.refundMaxPct}%).\n\n${links.map(({ p, url }) => `${planName(p.plan)} · $${p.amount} · bought ${new Date(p.created).toDateString()}\nApprove: ${url}`).join("\n\n")}\n\nLinks expire in 7 days. Their message:\n${body}`;
      const html = `<div style="font:15px/1.6 -apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#0c0d10;max-width:600px"><p><b>${sender.email.replace(/</g, "&lt;")}</b> asked for a refund. Course progress: <b>${pct}%</b> (limit ${SITE.refundMaxPct}%).</p>${links.map(({ p, url }) => `<p style="border:1px solid #e3e5e8;border-radius:10px;padding:14px 16px">${planName(p.plan)} · $${p.amount} · bought ${new Date(p.created).toDateString()}<br><a href="${url}" style="display:inline-block;margin-top:10px;background:#0c0d10;color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none">Review &amp; approve refund</a></p>`).join("")}<p style="color:#5d6672;font-size:13px">Links expire in 7 days. Their message:</p><pre style="white-space:pre-wrap;background:#f3f3ef;padding:12px;border-radius:8px">${body.replace(/</g, "&lt;")}</pre></div>`;
      await notifyOwner(`Refund to approve: ${sender.email}`, text, html);
      return NextResponse.json(await done({ status: "refund-requested" }));
    }

    // Escalate (or the AI gave no usable reply): holding reply to the customer, full email to the owner.
    const first = fromName.split(" ")[0];
    await replyTo(sender.email, subject, mail.message_id, d.reply || `${first ? `Hi ${first}` : "Hi"},\n\nThanks for your email. Our team has received it and will follow up by email within 2 business days.`);
    await notifyOwner(`Needs a human: ${subject}`, `From: ${fromName ? `${fromName} ` : ""}<${sender.email}>\nSubject: ${subject}\n\n${account}\n\n--- Their message ---\n${body}\n\n--- Sent to them automatically ---\n${d.reply || "(standard holding reply)"}\n\nReply from hello@ in Zoho Mail (mail.zoho.com), not from this Gmail.`);
    return NextResponse.json(await done({ status: "escalated" }));
  } catch (e) {
    console.error("support-inbound failed:", (e as Error).message);
    // Let Resend retry later.
    await db.from("support_emails").delete().eq("id", id);
    return NextResponse.json({ error: "Processing failed" }, { status: 500 });
  }
}
