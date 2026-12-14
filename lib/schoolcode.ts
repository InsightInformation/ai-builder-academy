import "server-only";
import { Resend } from "resend";
import { admin } from "@/lib/server";
import { newClassCode } from "@/lib/classcode";
import { SITE } from "@/lib/config";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.aibuilderacademy.app";

// Creates a class code for a paid school invoice (once) and emails it to the teacher.
export async function fulfillSchoolInvoice(invoiceId: string) {
  const db = admin();
  const { data: inv } = await db.from("school_invoices").select("*").eq("id", invoiceId).maybeSingle();
  if (!inv) return;
  if (inv.code) return; // already done
  let code = "";
  for (let i = 0; i < 5 && !code; i++) {
    const c = newClassCode();
    const { error } = await db.from("class_codes").insert({ code: c, school: inv.school, seats: inv.seats, note: `Paid invoice ${invoiceId}`, teacher_email: inv.teacher_email });
    if (!error) code = c;
  }
  if (!code) throw new Error("could not create class code");
  await db.from("school_invoices").update({ code, status: "paid" }).eq("id", invoiceId);
  const to = inv.teacher_email || inv.billing_email;
  if (!process.env.RESEND_API_KEY || !to) return;
  const text = `Thank you for your purchase. Your class is ready.\n\nClass code: ${code}\nSeats: ${inv.seats}\n\nFor students:\n1. Go to ${SITE_URL}/join\n2. Enter the class code\n3. Create a free account (or log in). The full course unlocks.\n\nFor teachers:\nSee every student's progress at ${SITE_URL}/teacher. Log in with ${inv.teacher_email || inv.billing_email}${inv.teacher_email ? "" : " (or reply and tell us which email should see the dashboard)"}.\n\nStudents 18 and older use Claude Code. Students 13 to 17 use Claude through GitHub Copilot; the lessons include their setup steps.\n\nQuestions? Reply to this email.\n\n— ${SITE.name}`;
  await new Resend(process.env.RESEND_API_KEY).emails.send({ from: `${SITE.name} <noreply@aibuilderacademy.app>`, replyTo: SITE.contactEmail, to, ...(inv.teacher_email && inv.billing_email !== inv.teacher_email ? { cc: inv.billing_email } : {}), subject: `Your class code for ${SITE.name}`, text }).catch(() => null);
}
