import { admin } from "@/lib/server";
import { unsubSig } from "@/lib/unsub";

// One-click unsubscribe from reminder emails (GET from the email link, POST from mail apps).
async function unsubscribe(req: Request) {
  const q = new URL(req.url).searchParams;
  const uid = q.get("u") || "";
  const ok = /^[0-9a-f-]{36}$/.test(uid) && q.get("s") === unsubSig(uid);
  if (ok) {
    const db = admin();
    const { data } = await db.auth.admin.getUserById(uid);
    if (data?.user) await db.auth.admin.updateUserById(uid, { user_metadata: { ...data.user.user_metadata, no_emails: true } });
  }
  return new Response(
    `<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Unsubscribed</title><body style="font:16px/1.6 -apple-system,Segoe UI,Helvetica,Arial,sans-serif;background:#fafaf8;color:#0c0d10"><div style="max-width:480px;margin:15vh auto;padding:28px;background:#fff;border:1px solid #e3e5e8;border-radius:14px"><h1 style="font-weight:500;font-size:24px;margin:0 0 10px">${ok ? "You're unsubscribed" : "Link not valid"}</h1><p>${ok ? "You won't get any more reminder emails. Your account and progress are unchanged." : "This unsubscribe link is invalid. Reply to any email from us and we'll remove you."}</p><p><a href="/learn">Back to your course</a></p></div></body>`,
    { headers: { "content-type": "text/html; charset=utf-8" } },
  );
}
export const GET = unsubscribe;
export const POST = unsubscribe;
