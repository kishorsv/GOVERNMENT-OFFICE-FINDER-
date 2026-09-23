import { allOffices } from "./offices-runtime";
import { SERVICES } from "@/data/services";
import { getActiveIncidents } from "@/data/incidents";
import { listActiveIncidents, listVerificationEvents } from "./store";
import type { Office } from "@/data/types";
import { haversineKm } from "./geo";

export interface DataAnomaly {
  id: string;
  type: "duplicate" | "missing_coords" | "stale_record" | "schedule_conflict" | "missing_services";
  severity: "high" | "medium" | "low";
  title: string;
  officeId?: string;
  officeName?: string;
  description: string;
  suggestedAction: string;
}

export async function runDataQualityAgent() {
  const offices = allOffices();
  const incidents = await listActiveIncidents();
  const seedIncidents = getActiveIncidents();
  const verifications = await listVerificationEvents();

  const anomalies: DataAnomaly[] = [];

  // 1. Duplicate & proximity detection (< 200 meters with similar officeType)
  for (let i = 0; i < offices.length; i++) {
    for (let j = i + 1; j < offices.length; j++) {
      const o1 = offices[i];
      const o2 = offices[j];
      const dKm = haversineKm(o1.lat, o1.lng, o2.lat, o2.lng);
      if (dKm < 0.2 && o1.officeType === o2.officeType) {
        anomalies.push({
          id: `dup-${o1.id}-${o2.id}`,
          type: "duplicate",
          severity: "high",
          title: `Potential Duplicate: ${o1.name} & ${o2.name}`,
          officeId: o1.id,
          officeName: o1.name,
          description: `Both offices share type "${o1.officeType}" and are separated by only ${Math.round(dKm * 1000)} meters.`,
          suggestedAction: "Merge duplicate entries or differentiate specific ward/counter branches."
        });
      }
    }
  }

  // 2. Stale records & missing data
  for (const o of offices) {
    if (!o.lat || !o.lng) {
      anomalies.push({
        id: `geo-${o.id}`,
        type: "missing_coords",
        severity: "high",
        title: `Missing Coordinates: ${o.name}`,
        officeId: o.id,
        officeName: o.name,
        description: "Office record lacks precise latitude/longitude pinning.",
        suggestedAction: "Geocode office address to enable map discovery and routing."
      });
    }

    if (!o.services || o.services.length === 0) {
      anomalies.push({
        id: `svc-${o.id}`,
        type: "missing_services",
        severity: "medium",
        title: `No Services Bound: ${o.name}`,
        officeId: o.id,
        officeName: o.name,
        description: "Office has no citizen services mapped to its profile.",
        suggestedAction: "Connect relevant department services to enable intent search."
      });
    }

    if (o.verification.lastVerified) {
      const ageDays = (Date.now() - new Date(o.verification.lastVerified).getTime()) / 86400000;
      if (ageDays > 90) {
        anomalies.push({
          id: `stale-${o.id}`,
          type: "stale_record",
          severity: "medium",
          title: `Stale Verification (>90 days): ${o.name}`,
          officeId: o.id,
          officeName: o.name,
          description: `Last verified ${Math.round(ageDays)} days ago. Official operating hours or contacts may have changed.`,
          suggestedAction: "Trigger crawler check against official department directory."
        });
      }
    }
  }

  return {
    scannedAt: new Date().toISOString(),
    totalOffices: offices.length,
    totalServices: SERVICES.length,
    activeIncidentsCount: seedIncidents.length + incidents.length,
    totalVerificationEvents: verifications.length,
    anomaliesCount: anomalies.length,
    anomalies
  };
}
