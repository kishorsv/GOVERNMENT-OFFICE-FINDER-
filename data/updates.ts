import type { GovernmentUpdate } from "./types";

/**
 * Government updates feed.
 *
 * Demonstration entries linked to official portals. Every item shows the
 * announcement date, department, source link and last-verified date. In
 * production this feed would be imported/synced from official channels.
 */
export const UPDATES: GovernmentUpdate[] = [
  {
    id: "upd-seva-sindhu",
    slug: "seva-sindhu-online-services",
    title: "Karnataka: consolidated citizen services available on Seva Sindhu portal",
    category: "service",
    date: "2026-07-20",
    departmentId: "dept-revenue",
    summary:
      "A wide range of Karnataka citizen services — certificates, licences and welfare applications — can be submitted online through the Seva Sindhu portal. Availability varies by service and district.",
    sourceUrl: "https://sevasindhu.karnataka.gov.in",
    lastVerified: "2026-07-20",
    important: true
  },
  {
    id: "upd-voter-helpline",
    slug: "voter-helpline-1950",
    title: "National Voter Helpline 1950 active for registration and corrections",
    category: "announcement",
    date: "2026-07-10",
    departmentId: "dept-eci",
    summary:
      "The Election Commission's voter helpline 1950 and the voter services portal support new voter registration, corrections and polling-station lookups.",
    sourceUrl: "https://voters.eci.gov.in",
    lastVerified: "2026-07-10"
  },
  {
    id: "upd-llr-online",
    slug: "learner-licence-online",
    title: "Learner's licence applications and tests available online in Karnataka",
    category: "service",
    date: "2026-07-02",
    departmentId: "dept-transport",
    summary:
      "Learner's licence applications and the online learner's licence test are available through the Parivahan portal and Karnataka transport services. Book slots through official channels only.",
    sourceUrl: "https://transport.karnataka.gov.in",
    lastVerified: "2026-07-02"
  },
  {
    id: "upd-bbmp-tax",
    slug: "bbmp-property-tax-online",
    title: "BBMP property tax and e-Khata services available online",
    category: "service",
    date: "2026-06-25",
    departmentId: "dept-municipal",
    summary:
      "Property owners in Bengaluru can assess and pay property tax and access e-Khata through the BBMP online portal.",
    sourceUrl: "https://bbmp.gov.in",
    lastVerified: "2026-06-25"
  },
  {
    id: "upd-udyam",
    slug: "udyam-registration-free",
    title: "Udyam registration for MSMEs is free and online",
    category: "service",
    date: "2026-06-18",
    departmentId: "dept-labour",
    summary:
      "Micro, small and medium enterprises can register on the official Udyam portal. Registration is free; beware of third-party sites charging fees.",
    sourceUrl: "https://udyamregistration.gov.in",
    lastVerified: "2026-06-18",
    important: true
  },
  {
    id: "upd-scholarship-cycle",
    slug: "scholarship-application-window",
    title: "Scholarship application windows open on the National Scholarship Portal",
    category: "deadline",
    date: "2026-07-15",
    departmentId: "dept-social-welfare",
    summary:
      "Central and state scholarship application windows open in phases on the National Scholarship Portal. Check the portal for your scheme's deadline; late applications are usually not accepted.",
    sourceUrl: "https://scholarships.gov.in",
    lastVerified: "2026-07-15",
    important: true
  },
  {
    id: "upd-helplines",
    slug: "emergency-helplines-guide",
    title: "Use 112 for emergencies; state and national helplines listed",
    category: "notice",
    date: "2026-06-10",
    departmentId: "dept-home",
    summary:
      "112 is the all-in-one emergency number across India. Police 100, fire 101, ambulance 102/108 and helplines such as 181 (women) and 14567 (children) remain active.",
    sourceUrl: "https://www.india.gov.in",
    lastVerified: "2026-06-10"
  }
];

export function getUpdate(id: string): GovernmentUpdate | undefined {
  return UPDATES.find((u) => u.id === id);
}
