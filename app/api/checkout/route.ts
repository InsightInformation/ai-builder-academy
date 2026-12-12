import { NextResponse } from "next/server";
import Stripe from "stripe";
import { isEnrolled, userFrom } from "@/lib/server";

export async function POST(req: Request) {
  const user = await userFrom(req);
  if (!user) return NextResponse.json({ error: "Create a free account first." }, { status: 401 });
  if (await isEnrolled(user)) return NextResponse.json({ url: "/learn" });

  const key = process.env.STRIPE_SECRET_KEY;
  const price = process.env.STRIPE_PRICE_ID;
  if (!key || !price) return NextResponse.json({ error: "Payments are not set up yet." }, { status: 500 });

  const site = process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin;
  const stripe = new Stripe(key);
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [{ price, quantity: 1 }],
    client_reference_id: user.id, // the webhook uses this to unlock the right account
    customer_email: user.email,
    allow_promotion_codes: true,
    success_url: `${site}/learn?enrolled=1`,
    cancel_url: `${site}/learn`,
  });
  return NextResponse.json({ url: session.url });
}
