import { NextRequest, NextResponse } from "next/server";
import { addVerificationEvent, listVerificationEvents, setOfficeStatus, uid } from "@/lib/store";
import { dispatchCivicEvent } from "@/lib/realtime";
import type { CitizenVerificationEvent, RealTimeOfficeStatus } from "@/data/types";

// In-memory rate limiting map: ip -> last timestamp
const rateLimits = new Map<string, number>();

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const officeId = searchParams.get("officeId");
  if (!officeId) {
    return NextResponse.json({ error: "officeId is required" }, { status: 400 });
  }

  const events = await listVerificationEvents(officeId);
  return NextResponse.json({
    officeId,
    totalVerifications: events.length,
    recentEvents: events.slice(0, 10)
  });
}

export async function POST(req: NextRequest) {
  // Anti-spam / rate-limiting: 1 submission per 30 seconds per IP
  const ip = req.headers.get("x-forwarded-for") || "local-ip";
  const now = Date.now();
  const lastTime = rateLimits.get(ip);
  if (lastTime && now - lastTime < 30000) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment before submitting another verification." },
      { status: 429 }
    );
  }
  rateLimits.set(ip, now);

  try {
    const body = await req.json();
    const { officeId, checks, reportedStatus, notes } = body;

    if (!officeId || !checks) {
      return NextResponse.json({ error: "Missing required verification fields" }, { status: 400 });
    }

    const event: CitizenVerificationEvent = {
      id: uid("vrf"),
      officeId,
      checks: {
        officeExists: checks.officeExists ?? null,
        addressCorrect: checks.addressCorrect ?? null,
        phoneCorrect: checks.phoneCorrect ?? null,
        hoursCorrect: checks.hoursCorrect ?? null,
        servicesAvailable: checks.servicesAvailable ?? null,
        accessibilityCorrect: checks.accessibilityCorrect ?? null
      },
      reportedStatus: reportedStatus ?? undefined,
      notes: typeof notes === "string" ? notes.slice(0, 500) : undefined,
      createdAt: new Date().toISOString(),
      userRole: "citizen"
    };

    await addVerificationEvent(event);

    // If citizen reported a live operational status, update office status immediately
    if (reportedStatus && ["open", "break", "closed"].includes(reportedStatus)) {
      const updatedStatus: RealTimeOfficeStatus = {
        status: reportedStatus,
        verifiedAt: new Date().toISOString(),
        confidence: "high",
        source: "Citizen Ground Verification",
        appointmentRequired: false,
        liveNote: `Citizen verified on ground (${reportedStatus === "open" ? "Counters active" : reportedStatus === "break" ? "Lunch break" : "Counters shut"})`
      };
      await setOfficeStatus(officeId, updatedStatus);
      dispatchCivicEvent("status_change", updatedStatus, officeId);
    }

    // Broadcast real-time update
    dispatchCivicEvent("verification_event", event, officeId);

    return NextResponse.json({
      success: true,
      message: "Thank you for contributing to civic accuracy. Your report has been recorded and will be weighted into confidence calculations.",
      event
    });
  } catch (err) {
    return NextResponse.json({ error: "Invalid verification submission" }, { status: 500 });
  }
}
