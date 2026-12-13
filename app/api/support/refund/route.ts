import Stripe from "stripe";
import { checkRefundSig, findUser, hasCertificate, planName, replyTo, stripe } from "@/lib/support";
import { progressPct } from "@/lib/server";
import { SITE } from "@/lib/config";

// The owner's refund approval link. GET shows a confirm page (email scanners pre-open links,
// so nothing happens on GET); the button POSTs to actually refund.

const esc = (x: string) => x.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const page = (title: string, body: string) =>
  new Response(
    `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title></head>
<body style="margin:0;background:#fafaf8;font:16px/1.6 -apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#0c0d10">
<div style="max-width:520px;margin:12vh auto;padding:28px;background:#fff;border:1px solid #e3e5e8;border-radius:14px">
<div style="font:600 13px ui-monospace,Menlo,monospace;letter-spacing:.06em;color:#5d6672;margin-bottom:10px">AI BUILDER ACADEMY · REFUND</div>
<h1 style="font-weight:500;font-size:26px;margin:0 0 12px">${title}</h1>${body}</div></body></html>`,
    { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } },
  );

async function load(sessionId: string) {
  const s = stripe();
  const cs = await s.checkout.sessions.retrieve(sessionId, { expand: ["payment_intent.latest_charge"] });
  const pi = cs.payment_intent as Stripe.PaymentIntent | null;
  const charge = pi?.latest_charge as Stripe.Charge | null | undefined;
  return { cs, pi, refunded: !!charge?.refunded };
}

function params(url: URL | URLSearchParams) {
  const q = url instanceof URL ? url.searchParams : url;
  return { s: q.get("s") || "", e: Number(q.get("e") || 0), sig: q.get("sig") || "" };
}

export async function GET(req: Request) {
  const { s, e, sig } = params(new URL(req.url));
  if (!checkRefundSig(s, e, sig)) return page("Link expired or invalid", "<p>Open the newest refund email, or refund from the Stripe dashboard.</p>");
  try {
    const { cs, refunded } = await load(s);
    const who = esc(cs.customer_details?.email ?? "this customer");
    const what = `${planName(cs.metadata?.plan ?? "full")} · $${((cs.amount_total ?? 0) / 100).toFixed(2)} · bought ${new Date(cs.created * 1000).toDateString()}`;
    if (refunded) return page("Already refunded", `<p>${who}<br>${what}</p>`);
    const user = cs.customer_details?.email ? await findUser(cs.customer_details.email.toLowerCase()) : null;
    const pct = user ? await progressPct(user.id) : 0;
    const certified = user ? await hasCertificate(user.id) : false;
    const days = Math.floor((Date.now() - cs.created * 1000) / 864e5);
    const ok = pct < SITE.refundMaxPct && !certified && days <= SITE.refundDays;
    const status = `<p style="padding:10px 12px;border-radius:8px;background:${ok ? "#ecf8f2" : "#fff4ec"};font-size:14px">Progress now: <b>${pct}%</b> (limit ${SITE.refundMaxPct}%) · Bought ${days} day${days === 1 ? "" : "s"} ago (limit ${SITE.refundDays})${certified ? " · <b>Certificate issued</b>" : ""}<br>${ok ? "Within policy." : "<b>Outside policy now.</b> You can still approve if you choose to."}</p>`;
    return page("Approve this refund?", `<p><b>${who}</b><br>${what}</p>${status}
<p style="color:#5d6672;font-size:14px">This refunds the full amount in Stripe, removes their access, and emails them a confirmation.</p>
<form method="post"><input type="hidden" name="s" value="${esc(s)}"><input type="hidden" name="e" value="${e}"><input type="hidden" name="sig" value="${esc(sig)}">
<button style="font:600 16px inherit;background:#0c0d10;color:#fff;border:0;border-radius:8px;padding:12px 20px;cursor:pointer">Approve refund</button></form>`);
  } catch {
    return page("Couldn't load this purchase", "<p>Refund it from the Stripe dashboard instead.</p>");
  }
}

export async function POST(req: Request) {
  const { s, e, sig } = params(new URLSearchParams(await req.text()));
  if (!checkRefundSig(s, e, sig)) return page("Link expired or invalid", "<p>Refund from the Stripe dashboard instead.</p>");
  try {
    const { cs, pi, refunded } = await load(s);
    if (refunded) return page("Already refunded", "<p>Nothing else to do.</p>");
    if (!pi) return page("No payment found", "<p>This checkout has no payment to refund.</p>");
    // Idempotency key: double-clicking the button never refunds twice.
    await stripe().refunds.create({ payment_intent: pi.id }, { idempotencyKey: `refund-${pi.id}` });
    const email = cs.customer_details?.email;
    const first = (cs.customer_details?.name || "").split(" ")[0];
    if (email) {
      await replyTo(email, "Your refund", "", `${first ? `Hi ${first}` : "Hi"},\n\nYour refund of $${((cs.amount_total ?? 0) / 100).toFixed(2)} for ${planName(cs.metadata?.plan ?? "full")} has been processed. Depending on your bank, it can take 5–10 business days to appear on your statement.\n\nThanks for giving AI Builder Academy a try. You're welcome back anytime.`, false);
    }
    return page("Refund approved", `<p>${esc(email ?? "The customer")} has been refunded and emailed a confirmation. Their access is removed automatically.</p>`);
  } catch (err) {
    console.error("refund approve failed:", (err as Error).message);
    return page("Refund failed", "<p>Stripe didn't accept the refund. Try again, or refund from the Stripe dashboard.</p>");
  }
}
