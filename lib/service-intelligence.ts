import { SERVICES, getService } from "@/data/services";
import { OFFICES, getOffice, getOfficesForService } from "@/data/offices";
import { getDepartment } from "@/data/departments";
import { getSource } from "@/data/sources";
import type { Service, Office, Department, DocumentItem } from "@/data/types";
import { haversineKm } from "./geo";

export interface ServiceOfficeMatch {
  service: Service;
  department?: Department;
  eligibleOffices: Office[];
  nearestOffice?: Office;
  nearestDistanceKm?: number;
}

export interface DocumentChecklist {
  serviceId: string;
  serviceName: string;
  officialSource: {
    label: string;
    url: string;
    lastVerified: string;
  };
  officialRequirements: DocumentItem[];
  beforeVisitingChecks: {
    check: string;
    importance: "mandatory" | "recommended" | "advisory";
    note?: string;
  }[];
  fees: string;
  processingTime: string;
  appointmentRequired: boolean;
  onlineAvailable: boolean;
}

/**
 * Service Intelligence Graph Resolver:
 * Maps: Problem/Intent -> Service -> Department -> Offices
 */
export function resolveServiceJourney(
  serviceSlugOrId: string,
  userLocation?: { lat: number; lng: number } | null
): ServiceOfficeMatch | null {
  const service = getService(serviceSlugOrId);
  if (!service) return null;

  const department = getDepartment(service.departmentId);
  const eligibleOffices = getOfficesForService(service.id);

  let nearestOffice: Office | undefined;
  let nearestDistanceKm: number | undefined;

  if (userLocation && eligibleOffices.length > 0) {
    let minD = Infinity;
    for (const o of eligibleOffices) {
      const d = haversineKm(userLocation.lat, userLocation.lng, o.lat, o.lng);
      if (d < minD) {
        minD = d;
        nearestOffice = o;
        nearestDistanceKm = Math.round(d * 10) / 10;
      }
    }
  }

  return {
    service,
    department,
    eligibleOffices,
    nearestOffice,
    nearestDistanceKm
  };
}

/**
 * Generates verified Document Assistant Checklist for any government service.
 * Explicitly separates official requirements from procedural visiting guidance.
 */
export function generateDocumentChecklist(serviceIdOrSlug: string): DocumentChecklist | null {
  const service = getService(serviceIdOrSlug);
  if (!service) return null;

  const source = getSource(service.sourceId);

  // Standard procedural checks based on service attributes
  const beforeVisiting: DocumentChecklist["beforeVisitingChecks"] = [
    {
      check: "Check current office operational hours and token cutoff",
      importance: "mandatory",
      note: "Most counters close token distribution 1-2 hours before office closing."
    },
    {
      check: "Carry original identity and address proofs along with photocopies",
      importance: "mandatory",
      note: "Officials require original documents for spot verification."
    }
  ];

  if (service.appointmentRequired ?? (service.id.includes("passport") || service.id.includes("driving"))) {
    beforeVisiting.unshift({
      check: "Book mandatory appointment slot before visiting",
      importance: "mandatory",
      note: "Walk-ins may not be accepted without an online appointment slip."
    });
  } else {
    beforeVisiting.push({
      check: "Verify if your taluk/ward has jurisdiction for your residential address",
      importance: "recommended",
      note: "Revenue and municipal applications are jurisdiction-specific."
    });
  }

  if (service.onlineAvailable) {
    beforeVisiting.push({
      check: "Check if application can be submitted online directly",
      importance: "advisory",
      note: `Online submission is available via ${source?.name ?? "official state portal"}.`
    });
  }

  return {
    serviceId: service.id,
    serviceName: service.name,
    officialSource: {
      label: source?.name ?? "Official Government Portal",
      url: service.sourceUrl,
      lastVerified: service.lastVerified
    },
    officialRequirements: service.documents,
    beforeVisitingChecks: beforeVisiting,
    fees: service.fees ?? "Nominal statutory fees (refer to official portal for exact slab)",
    processingTime: service.processingTime ?? "Typically 7–21 working days subject to verification",
    appointmentRequired: !!service.appointmentRequired,
    onlineAvailable: service.onlineAvailable
  };
}

/**
 * Discovers office_services connections.
 * Given an office, returns all enriched service offerings with requirements.
 */
export function getOfficeServiceIntelligence(officeId: string) {
  const office = getOffice(officeId);
  if (!office) return [];

  return office.services
    .map((sId) => {
      const svc = getService(sId);
      if (!svc) return null;
      return {
        service: svc,
        checklist: generateDocumentChecklist(svc.id)
      };
    })
    .filter(Boolean);
}
