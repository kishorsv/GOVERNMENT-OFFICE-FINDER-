/**
 * CivicFind domain model.
 *
 * Every government record (office / service / update) carries a verification
 * envelope: status, source, and last-verified date. Nothing is presented as
 * official without a source.
 */

export type VerificationStatus = "verified" | "needs_review" | "unverified";

export type OfficeCategory =
  | "administrative"
  | "healthcare"
  | "police"
  | "fire"
  | "transport"
  | "postal"
  | "education"
  | "employment"
  | "agriculture"
  | "judiciary"
  | "housing"
  | "social-welfare"
  | "election"
  | "accessibility";

export type ServiceCategory =
  | "Certificates"
  | "Identity"
  | "Transport"
  | "Education"
  | "Healthcare"
  | "Employment"
  | "Agriculture"
  | "Housing"
  | "Welfare"
  | "Revenue"
  | "Land"
  | "Business"
  | "Social Security"
  | "Public Safety";

export interface Source {
  id: string;
  name: string;
  organization: string;
  url: string;
  type: "government" | "directory" | "portal";
  note?: string;
}

export interface SourceRef {
  sourceId: string;
  url: string;
  label: string;
  lastVerified: string; // ISO date, the date this record was last checked
}

export interface WorkingHours {
  days: string; // e.g. "Monday – Friday"
  hours: string; // e.g. "10:00 – 17:30"
  note?: string;
}

export interface AccessibilityInfo {
  wheelchairAccess: boolean | null;
  accessibleEntrance: boolean | null;
  parking: boolean | null;
  restroom: boolean | null;
  assistanceDesk: boolean | null;
  note?: string;
}

export interface Office {
  id: string;
  slug: string;
  name: string;
  category: OfficeCategory;
  officeType: string;
  departmentId: string;
  state: string;
  district: string;
  taluk?: string;
  city: string;
  address: string;
  pinCode: string;
  lat: number;
  lng: number;
  /** Only present when verified. Never fabricated. */
  phone?: string | null;
  email?: string | null;
  website?: string | null;
  description: string;
  services: string[];
  workingHours?: WorkingHours | null;
  accessibility: AccessibilityInfo;
  verification: {
    status: VerificationStatus;
    sourceId?: string;
    sourceUrl?: string;
    lastVerified?: string;
    lastUpdated: string;
  };
  isEmergency?: boolean;
  /** Runtime flag — true when archived via the admin console. */
  archivedFlag?: boolean;
}

export interface DocumentItem {
  label: string;
  note?: string;
}

export interface Service {
  id: string;
  slug: string;
  name: string;
  category: ServiceCategory;
  shortDescription: string;
  longDescription: string;
  departmentId: string;
  onlineAvailable: boolean;
  offlineAvailable: boolean;
  officeTypes: string[];
  documents: DocumentItem[];
  /** Typical process steps — verify through the official source. */
  process: string[];
  eligibilityNote?: string;
  howToApply?: { online?: string; offline?: string };
  sourceId: string;
  sourceUrl: string;
  lastVerified: string;
  keywords: string[];
  popular?: boolean;
  /** Service intelligence extensions */
  fees?: string;
  processingTime?: string;
  appointmentRequired?: boolean;
  eligibility?: string[];
  officeIds?: string[];
}

export interface Department {
  id: string;
  slug: string;
  name: string;
  shortName?: string;
  level: "central" | "state";
  state?: string;
  description: string;
  website?: string;
}

export type UpdateCategory = "service" | "office" | "notice" | "deadline" | "announcement";

export interface GovernmentUpdate {
  id: string;
  slug: string;
  title: string;
  category: UpdateCategory;
  date: string; // ISO date of the announcement
  departmentId: string;
  summary: string;
  sourceUrl: string;
  lastVerified: string;
  important?: boolean;
}

export interface KnowledgeEntry {
  /** Natural-language patterns (lowercase) that trigger this entry. */
  patterns: string[];
  /** Related service ids surfaced when this intent is detected. */
  serviceIds: string[];
  /** Short, sourced guidance body. */
  answer: string;
  sourceId: string;
  sourceUrl: string;
  lastVerified: string;
}

/** Community correction report — stored in the runtime store. */
export interface Report {
  id: string;
  type: "office" | "service" | "other";
  targetId?: string;
  targetName?: string;
  issue: string;
  details: string;
  contact?: string;
  status: "open" | "reviewing" | "resolved" | "dismissed";
  createdAt: string;
}

export interface AuditLog {
  id: string;
  adminEmail: string;
  action: string;
  targetType: string;
  targetId?: string;
  details: string;
  createdAt: string;
}

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: "citizen" | "admin";
  createdAt: string;
  savedOffices: string[];
  savedServices: string[];
  recentSearches: { q: string; at: string }[];
}

export type Locale = "en" | "hi" | "kn";

export const OFFICE_CATEGORIES: { id: OfficeCategory; label: string; emoji: string; blurb: string }[] = [
  { id: "administrative", label: "Administrative", emoji: "🏛️", blurb: "District, taluk, revenue, municipal & panchayat offices" },
  { id: "transport", label: "Transport", emoji: "🚌", blurb: "RTO, driving licence & vehicle registration services" },
  { id: "healthcare", label: "Healthcare", emoji: "🏥", blurb: "Government hospitals, PHCs and district health services" },
  { id: "police", label: "Police", emoji: "👮", blurb: "Police stations and public safety services" },
  { id: "fire", label: "Fire & Rescue", emoji: "🚒", blurb: "Fire stations and emergency response" },
  { id: "education", label: "Education", emoji: "🎓", blurb: "Government schools, colleges and education departments" },
  { id: "employment", label: "Employment", emoji: "💼", blurb: "Employment exchanges, labour and skill development" },
  { id: "agriculture", label: "Agriculture", emoji: "🌾", blurb: "Agriculture and farmer services" },
  { id: "judiciary", label: "Judiciary", emoji: "⚖️", blurb: "Courts and legal services" },
  { id: "housing", label: "Housing", emoji: "🏠", blurb: "Housing boards and urban development" },
  { id: "social-welfare", label: "Social Welfare", emoji: "👩‍👧", blurb: "Women, children, senior citizen and disability services" },
  { id: "election", label: "Election", emoji: "🗳️", blurb: "Voter services and election offices" },
  { id: "postal", label: "Postal", emoji: "📮", blurb: "Post offices and postal services" },
  { id: "accessibility", label: "Accessibility Services", emoji: "♿", blurb: "Inclusive and accessible citizen services" }
];

export const SERVICE_CATEGORIES: { id: ServiceCategory; emoji: string; blurb: string }[] = [
  { id: "Certificates", emoji: "📜", blurb: "Income, birth, death, caste & residence certificates" },
  { id: "Identity", emoji: "🪪", blurb: "Aadhaar, voter ID, ration card & address proof" },
  { id: "Transport", emoji: "🚌", blurb: "Licences, vehicle registration & permits" },
  { id: "Education", emoji: "🎓", blurb: "Admissions, scholarships & education documents" },
  { id: "Healthcare", emoji: "🏥", blurb: "Government health services & schemes" },
  { id: "Employment", emoji: "💼", blurb: "Job registration, labour rights & skill training" },
  { id: "Agriculture", emoji: "🌾", blurb: "Farmer schemes, land & agriculture services" },
  { id: "Housing", emoji: "🏠", blurb: "Housing schemes & urban services" },
  { id: "Welfare", emoji: "👩‍👧", blurb: "Social welfare, women & child services" },
  { id: "Revenue", emoji: "🧾", blurb: "Revenue records & tax-related services" },
  { id: "Land", emoji: "🗺️", blurb: "Land records, registration & mutation" },
  { id: "Business", emoji: "🏢", blurb: "Business registrations & licences" },
  { id: "Social Security", emoji: "🛡️", blurb: "Pensions & social security schemes" },
  { id: "Public Safety", emoji: "🚨", blurb: "Police, emergency & public safety" }
];

// ── CivicPulse AI Intelligence Models ──────────────────────────────────────

export type ConfidenceLevel = "high" | "medium" | "low" | "unknown";

export interface DataConfidenceEnvelope {
  source: string;
  sourceType: "official" | "crowdsourced" | "algorithmic" | "satellite_gis";
  verifiedAt: string;
  confidence: ConfidenceLevel;
  expiresAt?: string;
  updatedAt: string;
}

export type OfficeOpenStatus = "open" | "closed" | "break" | "unknown";

export interface RealTimeOfficeStatus {
  status: OfficeOpenStatus;
  verifiedAt: string;
  confidence: ConfidenceLevel;
  source: string;
  appointmentRequired: boolean;
  lastKnownStatus?: OfficeOpenStatus;
  lastKnownVerifiedAt?: string;
  liveNote?: string;
}

export interface CitizenVerificationEvent {
  id: string;
  officeId: string;
  checks: {
    officeExists: boolean | null;
    addressCorrect: boolean | null;
    phoneCorrect: boolean | null;
    hoursCorrect: boolean | null;
    servicesAvailable: boolean | null;
    accessibilityCorrect: boolean | null;
  };
  reportedStatus?: OfficeOpenStatus;
  notes?: string;
  createdAt: string;
  userRole?: "citizen" | "admin" | "verified_volunteer";
}

export type IncidentType =
  | "flooding"
  | "road_closure"
  | "construction"
  | "temporary_closure"
  | "relocation"
  | "severe_weather";

export type IncidentSeverity = "low" | "moderate" | "critical";

export interface CivicIncident {
  id: string;
  type: IncidentType;
  title: string;
  description: string;
  severity: IncidentSeverity;
  lat: number;
  lng: number;
  radiusKm: number;
  source: string;
  createdAt: string;
  updatedAt: string;
  expiresAt: string;
  confidence: ConfidenceLevel;
  affectedOfficeIds?: string[];
}

export interface SatelliteObservation {
  id: string;
  targetArea: string;
  lat: number;
  lng: number;
  observationType: "flood_inundation" | "road_accessibility" | "land_use" | "infrastructure";
  severity: "clear" | "caution" | "impassable";
  confidence: ConfidenceLevel;
  sourceSatellite: string; // e.g. "Sentinel-2 / Copernicus", "ISRO Bhuvan", "Landsat-9"
  observedAt: string;
  details: string;
}

export interface GisFloodZone {
  id: string;
  name: string;
  riskLevel: "low" | "moderate" | "high";
  coordinates: [number, number][];
  lastUpdated: string;
  source: string;
}

export interface DemandPrediction {
  level: "low" | "moderate" | "high";
  score: number; // 0 - 100
  peakHours: string;
  bestTimeToVisit: string;
  basis: string;
  isPrediction: true;
}

export interface CivicAlertSubscription {
  id: string;
  email?: string;
  phone?: string;
  officeIds: string[];
  serviceIds: string[];
  notifyOnDisruption: boolean;
  notifyOnStatusChange: boolean;
  createdAt: string;
}

