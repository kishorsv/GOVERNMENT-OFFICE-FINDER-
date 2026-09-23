import { NextRequest, NextResponse } from "next/server";
import { getActiveIncidents } from "@/data/incidents";
import { listActiveIncidents, addIncident, uid } from "@/lib/store";
import { dispatchCivicEvent } from "@/lib/realtime";
import type { CivicIncident } from "@/data/types";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const seedIncidents = getActiveIncidents();
  const runtimeIncidents = await listActiveIncidents();

  // Merge seed and runtime incidents
  const allMap = new Map<string, CivicIncident>();
  for (const inc of [...seedIncidents, ...runtimeIncidents]) {
    allMap.set(inc.id, inc);
  }

  const incidents = Array.from(allMap.values()).filter(
    (inc) => new Date(inc.expiresAt).getTime() > Date.now()
  );

  return NextResponse.json({
    incidents,
    count: incidents.length,
    timestamp: new Date().toISOString()
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, description, type, severity, lat, lng, radiusKm, source, hoursValid } = body;

    if (!title || !type || lat == null || lng == null) {
      return NextResponse.json({ error: "Missing required incident fields" }, { status: 400 });
    }

    const now = new Date();
    const expiresAt = new Date(now.getTime() + (hoursValid || 24) * 3600 * 1000).toISOString();

    const incident: CivicIncident = {
      id: uid("inc"),
      title,
      description: description || "",
      type,
      severity: severity || "moderate",
      lat: Number(lat),
      lng: Number(lng),
      radiusKm: Number(radiusKm) || 1.0,
      source: source || "Verified Public Administration Report",
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
      expiresAt,
      confidence: "high"
    };

    await addIncident(incident);
    dispatchCivicEvent("incident_alert", incident, undefined, incident.id);

    return NextResponse.json({ success: true, incident });
  } catch {
    return NextResponse.json({ error: "Failed to record incident" }, { status: 500 });
  }
}
