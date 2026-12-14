import { NextResponse } from "next/server";
import Stripe from "stripe";
import { admin, isAdmin, userFrom } from "@/lib/server";
import { SITE } from "@/lib/config";

const okEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

// Admin: list school invoices, or create and send one through Stripe. When it's paid, the webhook creates the class code.
export async function GET(req: Request) {
  const user = await userFrom(req);
  if (!user || !isAdmin(user)) return NextResponse.json({ error: "Admins only." }, { status: 403 });
  const { data, error } = await admin().from("school_invoices").select("*").order("created_at", { ascending: false }).limit(50);
  if (error) return NextResponse.json({ error: "Run supabase/migration-teachers.sql in Supabase first." }, { status: 500 });
  return NextResponse.json({ invoices: data });
}

export async function POST(req: Request) {
  const user = await userFrom(req);
  if (!user || !isAdmin(user)) return NextResponse.json({ error: "Admins only." }, { status: 403 });
  const b = await req.json().catch(() => ({}));
  const school = String(b?.school || "").trim().slice(0, 120);
  const billing = String(b?.billingEmail || "").trim().toLowerCase();
  const teacher = String(b?.teacherEmail || "").trim().toLowerCase();
  const seats = Math.floor(Number(b?.seats));
  if (!school || !okEmail(billing) || (teacher && !okEmail(teacher))) return NextResponse.json({ error: "Add the school name and a valid billing email (teacher email optional)." }, { status: 400 });
  if (!(seats >= SITE.schoolMinSeats && seats <= 5000)) return NextResponse.json({ error: `Seats must be between ${SITE.schoolMinSeats} and 5000.` }, { status: 400 });
  const per = seats >= SITE.schoolBulkAt ? SITE.schoolSeatBulk : SITE.schoolSeat;
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  if (!key) return NextResponse.json({ error: "Stripe isn't set up." }, { status: 500 });
  const stripe = new Stripe(key);
  try {
    const customer = await stripe.customers.create({ email: billing, name: school, metadata: { kind: "school" } });
    const meta = { kind: "school", school, seats: String(seats), teacher_email: teacher };
    const invoice = await stripe.invoices.create({ customer: customer.id, collection_method: "send_invoice", days_until_due: 30, metadata: meta, description: `${SITE.name}: ${seats} student seats with lifetime access`, auto_advance: true });
    await stripe.invoiceItems.create({ customer: customer.id, invoice: invoice.id, amount: seats * per * 100, currency: "usd", description: `${SITE.name} student seats: ${seats} × $${per}` });
    const final = await stripe.invoices.finalizeInvoice(invoice.id!);
    await stripe.invoices.sendInvoice(final.id!);
    await admin().from("school_invoices").insert({ id: final.id, school, billing_email: billing, teacher_email: teacher || null, seats, amount_cents: seats * per * 100, url: final.hosted_invoice_url ?? null });
    return NextResponse.json({ ok: true, url: final.hosted_invoice_url, amount: seats * per });
  } catch (e) {
    console.error("school invoice failed:", (e as Error).message);
    return NextResponse.json({ error: `Stripe didn't create the invoice: ${(e as Error).message}` }, { status: 500 });
  }
}
