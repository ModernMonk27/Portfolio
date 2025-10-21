import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

// You need to install razorpay: npm install razorpay
import Razorpay from "razorpay";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { amount } = body;

  // Use your Razorpay key and secret from dashboard
  const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID!,
    key_secret: process.env.RAZORPAY_KEY_SECRET!,
  });

  try {
    const order = await razorpay.orders.create({
      amount: amount, // amount in paise
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    });
    return NextResponse.json(order);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
