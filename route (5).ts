import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { getStripe } from "@/lib/stripe";

// TODO before launch: verify Stripe signature, validate event type and amount,
// then write an idempotent purchase/entitlement using a server-only Supabase client.
// Never grant access based on a client redirect or unverified checkout metadata.
export async function POST(req: Request) {
  const signature = (await headers()).get("stripe-signature");
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!signature || !secret) {
    return NextResponse.json({ error: "Webhook not configured." }, { status: 400 });
  }

  const body = await req.text();
  try {
    getStripe().webhooks.constructEvent(body, signature, secret);
  } catch {
    return NextResponse.json({ error: "Invalid webhook signature or Stripe is not configured." }, { status: 400 });
  }
  return NextResponse.json({
    received: true,
    note: "Signature verified; entitlement persistence must be implemented before live payments."
  });
}
