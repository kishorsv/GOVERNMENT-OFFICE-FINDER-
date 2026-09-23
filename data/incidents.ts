import type { CivicIncident } from "./types";

export const INITIAL_INCIDENTS: CivicIncident[] = [
  {
    id: "inc-blr-rain-01",
    type: "flooding",
    title: "Waterlogging near Silk Board Junction",
    description: "Moderate waterlogging affecting approach roads to nearby municipal and transport offices. Traffic diverted along Outer Ring Road.",
    severity: "moderate",
    lat: 12.9172,
    lng: 77.6227,
    radiusKm: 2.5,
    source: "Bengaluru Traffic Police & BBMP Disaster Monitoring",
    createdAt: "2026-09-22T08:30:00Z",
    updatedAt: "2026-09-23T06:00:00Z",
    expiresAt: "2026-09-25T18:00:00Z",
    confidence: "high",
    affectedOfficeIds: ["off-blr-south-taluk", "off-blr-central-rto"]
  },
  {
    id: "inc-blr-metro-02",
    type: "construction",
    title: "Metro Phase 2A Work on Outer Ring Road",
    description: "Lane restrictions and construction barriers near Kadubeesanahalli. Service road access is slowed down; allow 20 minutes extra travel time.",
    severity: "low",
    lat: 12.9352,
    lng: 77.6946,
    radiusKm: 1.8,
    source: "BMRCL Public Advisory",
    createdAt: "2026-09-15T00:00:00Z",
    updatedAt: "2026-09-20T10:00:00Z",
    expiresAt: "2026-10-15T23:59:59Z",
    confidence: "high"
  },
  {
    id: "inc-blr-renovation-03",
    type: "temporary_closure",
    title: "Aadhaar Counter Maintenance - Jayanagar Sub-registrar Office",
    description: "Biometric authentication terminals undergoing scheduled UIDAI server migration today. Aadhaar updation services resume tomorrow at 10:00 AM.",
    severity: "moderate",
    lat: 12.9298,
    lng: 77.5834,
    radiusKm: 0.5,
    source: "Department of Revenue & Stamps Notice Board",
    createdAt: "2026-09-23T04:00:00Z",
    updatedAt: "2026-09-23T04:00:00Z",
    expiresAt: "2026-09-24T04:30:00Z",
    confidence: "high",
    affectedOfficeIds: ["off-blr-jayanagar-subreg"]
  }
];

export function getActiveIncidents(): CivicIncident[] {
  const now = new Date().toISOString();
  return INITIAL_INCIDENTS.filter((inc) => inc.expiresAt > now);
}

export function getIncidentsForOffice(officeLat: number, officeLng: number, officeId?: string): CivicIncident[] {
  const active = getActiveIncidents();
  return active.filter((inc) => {
    if (officeId && inc.affectedOfficeIds?.includes(officeId)) return true;
    // Simple approx haversine distance
    const dLat = (inc.lat - officeLat) * 111;
    const dLng = (inc.lng - officeLng) * 111 * Math.cos((officeLat * Math.PI) / 180);
    const distKm = Math.sqrt(dLat * dLat + dLng * dLng);
    return distKm <= inc.radiusKm;
  });
}
