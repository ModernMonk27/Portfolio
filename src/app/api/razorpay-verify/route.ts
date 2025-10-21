import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;

  // Verify payment signature
  const key_secret = process.env.RAZORPAY_KEY_SECRET!;
  const generated_signature = crypto
    .createHmac("sha256", key_secret)
    .update(razorpay_order_id + "|" + razorpay_payment_id)
    .digest("hex");

  if (generated_signature === razorpay_signature) {
    // Payment is verified
    return NextResponse.json({ success: true });
  } else {
    return NextResponse.json(
      { success: false, error: "Signature mismatch" },
      { status: 400 }
    );
  }
}
