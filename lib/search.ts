import { getOfficeBySlug } from "@/data/offices";
import { allOffices } from "./offices-runtime";
import { SERVICES, getService, getServiceBySlug } from "@/data/services";
import { DEPARTMENTS, getDepartment } from "@/data/departments";
import { haversineKm, matchLocation, pinToLocation, formatDistance } from "./geo";
import type { Office, Service, VerificationStatus } from "@/data/types";

export type IntentType = "service" | "office" | "location" | "emergency" | "general";

export interface SearchOptions {
  q: string;
  lat?: number | null;
  lng?: number | null;
  radiusKm?: number | null;
  category?: string | null;
  state?: string | null;
  district?: string | null;
  limit?: number;
}

export interface Ranked<T> {
  item: T;
  score: number;
  distanceKm?: number;
  reasons: string[];
}

const STOPWORDS = new Set([
  "i", "me", "my", "need", "want", "the", "a", "an", "to", "for", "of", "in", "on", "at", "can", "get",
  "apply", "how", "do", "does", "where", "what", "is", "are", "near", "nearest", "around", "please",
  "find", "looking", "some", "any", "help", "which", "office", "services", "service", "have", "has"
]);

function tokenize(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter(Boolean)
    .filter((t) => !STOPWORDS.has(t) && t.length > 1);
}

function fuzzyScore(text: string, tokens: string[]): number {
  const t = text.toLowerCase();
  let score = 0;
  for (const tok of tokens) {
    if (t === tok) score += 12;
    else if (t.startsWith(tok)) score += 9;
    else if (t.includes(tok)) score += 7;
    else {
      // subsequence score
      let i = 0;
      for (const ch of t) if (ch === tok[i]) i++;
      if (i >= Math.min(3, tok.length)) score += 3;
    }
  }
  return score;
}

function matchCategory(queryTokens: string[], haystack: string): boolean {
  return haystack
    .toLowerCase()
    .split(/[\s&/]+/)
    .some((w) => queryTokens.includes(w) && w.length > 3);
}

export function classifyIntent(q: string): IntentType {
  const s = q.toLowerCase();
  if (/(emergency|ambulance|fire|police now|urgent)/.test(s)) return "emergency";
  if (/(near me|nearby|nearest|close to|around me|in bengaluru|in mysuru|in \w+)/.test(s)) return "location";
  if (/(rto|police station|hospital|office|taluk|kendra|court|post office|centre|phc|chc)/.test(s)) return "office";
  if (/(certificate|licence|license|registration|pension|scholarship|ration|aadhaar|voter|passport|fir|complaint|land|property|udyam|admission)/.test(s))
    return "service";
  return "general";
}

/** Match a natural-language request to the most relevant service. */
export function matchService(q: string, limit = 5): Ranked<Service>[] {
  const tokens = tokenize(q);
  const raw = q.toLowerCase();
  const results: Ranked<Service>[] = SERVICES.map((svc) => {
    let score = 0;
    const reasons: string[] = [];
    const name = svc.name.toLowerCase();
    score += fuzzyScore(name, tokens) * 2;
    score += fuzzyScore(svc.shortDescription, tokens) * 0.5;
    for (const kw of svc.keywords) {
      const k = kw.toLowerCase();
      if (raw.includes(k)) {
        score += k.length >= raw.length * 0.7 ? 18 : 9;
        reasons.push(`Matched "${kw}"`);
      } else {
        score += fuzzyScore(k, tokens) * 0.8;
      }
    }
    if (matchCategory(tokens, svc.category)) {
      score += 6;
      reasons.push(`Category: ${svc.category}`);
    }
    if (svc.popular) score += 1.5;
    return { item: svc, score, reasons };
  });
  return results.filter((r) => r.score > 4).sort((a, b) => b.score - a.score).slice(0, limit);
}

const verificationBoost: Record<VerificationStatus, number> = { verified: 8, needs_review: 3, unverified: 0 };

export function searchOffices(opts: SearchOptions): Ranked<Office>[] {
  const tokens = tokenize(opts.q);
  const raw = opts.q.toLowerCase();
  const loc = opts.lat != null && opts.lng != null ? { lat: opts.lat, lng: opts.lng } : null;

  const results: Ranked<Office>[] = allOffices().map((office) => {
    let score = 0;
    const reasons: string[] = [];
    const name = office.name.toLowerCase();

    if (tokens.length === 0) {
      score += 5;
    } else {
      score += fuzzyScore(name, tokens) * 2.2;
      score += fuzzyScore(office.officeType, tokens) * 1.8;
      score += fuzzyScore(office.district + " " + office.city, tokens) * 1;
      score += fuzzyScore(office.description, tokens) * 0.4;
      for (const sid of office.services) {
        const svc = getService(sid);
        if (!svc) continue;
        const sname = svc.name.toLowerCase();
        if (raw.includes(sname.slice(0, Math.max(8, sname.length)))) {
          score += 6;
          reasons.push(`Offers ${svc.name}`);
        } else {
          score += fuzzyScore(sname, tokens) * 0.6;
        }
        for (const kw of svc.keywords) {
          if (raw.includes(kw.toLowerCase())) {
            score += 4;
            reasons.push(`Offers ${svc.name}`);
            break;
          }
        }
      }
      // category match
      if (opts.category && office.category === opts.category) {
        score += 8;
        reasons.push("Matches category filter");
      }
      if (matchCategory(tokens, office.category)) {
        score += 4;
        reasons.push(`Category: ${office.category}`);
      }
      // location word match
      if (tokens.some((t) => office.district.toLowerCase().includes(t) || office.city.toLowerCase().includes(t))) {
        score += 6;
        reasons.push(`Located in ${office.district}`);
      }
    }

    // verification boost
    score += verificationBoost[office.verification.status];
    if (office.verification.status === "verified") reasons.push("Verified record");

    // freshness
    const updated = new Date(office.verification.lastUpdated).getTime();
    const ageDays = (Date.now() - updated) / 86400000;
    if (ageDays < 60) score += 2;

    // distance
    let distanceKm: number | undefined;
    if (loc) {
      distanceKm = haversineKm(loc.lat, loc.lng, office.lat, office.lng);
      const radius = opts.radiusKm ?? 25;
      if (distanceKm <= radius) {
        score += Math.max(0, 12 - distanceKm * 0.35);
        reasons.push(`${formatDistance(distanceKm)} away`);
      } else {
        score -= 30;
      }
    }

    // filters
    if (opts.state && office.state !== opts.state) score -= 50;
    if (opts.district && office.district !== opts.district) score -= 50;

    return { item: office, score, distanceKm, reasons };
  });

  return results
    .filter((r) => (tokens.length === 0 && r.score >= 5) || r.score > 6)
    .sort((a, b) => b.score - a.score)
    .slice(0, opts.limit ?? 25);
}

export interface ResolvedRequest {
  service?: Service;
  department?: ReturnType<typeof getDepartment>;
  likelyOfficeType?: string;
  offices: Ranked<Office>[];
  explanation: string;
}

/** "Where should I go?" resolution: query → service → department → office type → nearby offices. */
export function resolveRequest(q: string, lat?: number | null, lng?: number | null): ResolvedRequest {
  const matches = matchService(q, 1);
  const service = matches[0]?.item;
  const department = service ? getDepartment(service.departmentId) : undefined;
  const officeType = service?.officeTypes[0];

  const officeQuery = service
    ? `${officeType ?? department?.name ?? ""} ${service.keywords[0] ?? ""}`.trim()
    : q;
  const offices = searchOffices({ q: officeQuery, lat, lng, radiusKm: 50, limit: 6 });

  let explanation: string;
  if (service) {
    explanation = `Based on "${q}", the most relevant service is "${service.name}" (${service.category}), handled by the ${department?.name ?? "relevant department"}.`;
  } else {
    explanation = `We couldn't map "${q}" to a specific service. Here are nearby government offices that may help.`;
  }
  return { service, department, likelyOfficeType: officeType, offices, explanation };
}

export interface SearchResponse {
  query: string;
  intent: IntentType;
  resolvedLocation?: { lat: number; lng: number; label: string };
  offices: Ranked<Office>[];
  services: Ranked<Service>[];
  suggestions: { kind: "office" | "service" | "category" | "location"; label: string; value: string }[];
  zeroResult: boolean;
}

export function searchAll(opts: SearchOptions): SearchResponse {
  const q = opts.q.trim();
  const intent = classifyIntent(q);

  let resolvedLocation: SearchResponse["resolvedLocation"];
  if (!(opts.lat != null && opts.lng != null)) {
    resolvedLocation = matchLocation(q) ?? pinToLocation(q.replace(/\D/g, "")) ?? undefined;
  }

  const effLat = opts.lat ?? resolvedLocation?.lat;
  const effLng = opts.lng ?? resolvedLocation?.lng;

  const offices = searchOffices({ ...opts, q, lat: effLat, lng: effLng });
  const services = matchService(q, 6);

  const suggestions: SearchResponse["suggestions"] = [];
  if (services[0] && services[0].score > 12) {
    const svc = services[0].item;
    suggestions.push({ kind: "service", label: svc.name, value: svc.name });
    for (const ot of svc.officeTypes.slice(0, 2)) {
      suggestions.push({ kind: "office", label: `${ot} near ${resolvedLocation?.label ?? "me"}`, value: `${ot} near me` });
    }
  }
  const officeMatches = offices.slice(0, 2).map((o) => o.item);
  for (const o of officeMatches) {
    suggestions.push({ kind: "office", label: o.name, value: o.name });
  }
  const topSvc = services[0]?.item;
  if (topSvc) suggestions.push({ kind: "category", label: `All ${topSvc.category} services`, value: topSvc.category });

  const zeroResult = offices.length === 0 && services.length === 0;

  return { query: q, intent, resolvedLocation, offices, services, suggestions, zeroResult };
}

/** Related suggestions shown when a search has no direct match. */
export function zeroResultSuggestions(q: string): { kind: "office" | "service" | "category"; label: string; value: string }[] {
  const tokens = tokenize(q);
  const out: { kind: "office" | "service" | "category"; label: string; value: string }[] = [];
  for (const svc of SERVICES) {
    const nameTokens = tokenize(svc.name);
    const overlap = nameTokens.some((t) => tokens.includes(t));
    if (overlap && out.length < 3) out.push({ kind: "service", label: svc.name, value: svc.name });
  }
  for (const ot of ["Revenue Office", "Sub-Registrar Office", "Taluk Office", "RTO", "Police Station"]) {
    const otTokens = tokenize(ot);
    const overlap = otTokens.some((t) => tokens.includes(t));
    if (overlap && out.length < 5) out.push({ kind: "office", label: ot, value: ot });
  }
  if (out.length === 0) {
    out.push(
      { kind: "service", label: "Income Certificate", value: "Income Certificate" },
      { kind: "service", label: "Land Records (RTC)", value: "Land Records" },
      { kind: "office", label: "Revenue Office", value: "Revenue Office near me" }
    );
  }
  return out.slice(0, 5);
}

export { getOfficeBySlug, getServiceBySlug };
export const ALL_SERVICES = SERVICES;
export const ALL_DEPARTMENTS = DEPARTMENTS;
