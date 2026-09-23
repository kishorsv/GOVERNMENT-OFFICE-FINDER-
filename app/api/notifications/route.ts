import { NextRequest, NextResponse } from "next/server";
import { addSubscription, listSubscriptions, uid } from "@/lib/store";
import type { CivicAlertSubscription } from "@/data/types";

export const dynamic = "force-dynamic";

export async function GET() {
  const subs = await listSubscriptions();
  return NextResponse.json({ totalSubscriptions: subs.length });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, phone, officeIds, serviceIds, notifyOnDisruption, notifyOnStatusChange } = body;

    if (!email && !phone) {
      return NextResponse.json({ error: "Email or phone number is required to receive civic alerts." }, { status: 400 });
    }

    const sub: CivicAlertSubscription = {
      id: uid("sub"),
      email: email?.trim(),
      phone: phone?.trim(),
      officeIds: Array.isArray(officeIds) ? officeIds : [],
      serviceIds: Array.isArray(serviceIds) ? serviceIds : [],
      notifyOnDisruption: notifyOnDisruption !== false,
      notifyOnStatusChange: notifyOnStatusChange !== false,
      createdAt: new Date().toISOString()
    };

    await addSubscription(sub);

    return NextResponse.json({
      success: true,
      message: "Successfully subscribed to CivicPulse alert notifications. You will receive alerts when verified status changes occur.",
      subscriptionId: sub.id
    });
  } catch {
    return NextResponse.json({ error: "Failed to process notification subscription" }, { status: 500 });
  }
}
