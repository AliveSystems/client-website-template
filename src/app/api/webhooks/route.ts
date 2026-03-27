import { NextRequest, NextResponse } from "next/server";

// Webhook handler — extend for Stripe, GHL, or other providers
export async function POST(req: NextRequest) {
  const body = await req.json();
  console.log("Webhook received:", body);
  return NextResponse.json({ received: true });
}
