import type { Department } from "./types";

/**
 * Departments in the CivicFind knowledge base.
 * These are real government departments; descriptions are general and linked
 * to official portals where possible.
 */
export const DEPARTMENTS: Department[] = [
  {
    id: "dept-revenue",
    slug: "revenue-department",
    name: "Revenue Department",
    level: "state",
    state: "Karnataka",
    description:
      "Responsible for land records, revenue administration, certificates (income, residence, caste where applicable) and disaster relief at the district and taluk level.",
    website: "https://revenue.karnataka.gov.in"
  },
  {
    id: "dept-transport",
    slug: "transport-department",
    name: "Transport Department",
    level: "state",
    state: "Karnataka",
    description:
      "Administers driving licences, vehicle registration, permits and road-safety enforcement through Regional Transport Offices (RTOs).",
    website: "https://transport.karnataka.gov.in"
  },
  {
    id: "dept-health",
    slug: "health-family-welfare",
    name: "Health & Family Welfare Department",
    level: "state",
    state: "Karnataka",
    description:
      "Runs government hospitals, primary and community health centres, and public-health programmes including birth/death registration support.",
    website: "https://karunadu.karnataka.gov.in/hfw"
  },
  {
    id: "dept-home",
    slug: "home-department",
    name: "Home Department",
    level: "state",
    state: "Karnataka",
    description:
      "Oversees police, fire and emergency services, public order, and citizen services such as FIRs, NOCs and police verification.",
    website: "https://home.karnataka.gov.in"
  },
  {
    id: "dept-education",
    slug: "education-department",
    name: "Education Department",
    level: "state",
    state: "Karnataka",
    description:
      "Governs government schools, colleges and education programmes, including scholarships, admissions and transfer certificates.",
    website: "https://schooleducation.karnataka.gov.in"
  },
  {
    id: "dept-labour",
    slug: "labour-skill-development",
    name: "Labour & Skill Development Department",
    level: "state",
    state: "Karnataka",
    description:
      "Runs employment exchanges, labour welfare services and skill-development training programmes.",
    website: "https://labour.karnataka.gov.in"
  },
  {
    id: "dept-agriculture",
    slug: "agriculture-department",
    name: "Agriculture Department",
    level: "state",
    state: "Karnataka",
    description:
      "Provides farmer-support services, agricultural extension, horticulture and scheme implementation through district agriculture offices.",
    website: "https://agriculture.karnataka.gov.in"
  },
  {
    id: "dept-social-welfare",
    slug: "social-welfare-department",
    name: "Social Welfare Department",
    level: "state",
    state: "Karnataka",
    description:
      "Implements welfare schemes for communities, persons with disabilities and senior citizens, including pensions and scholarships.",
    website: "https://socialwelfare.karnataka.gov.in"
  },
  {
    id: "dept-wcd",
    slug: "women-child-development",
    name: "Women & Child Development Department",
    level: "state",
    state: "Karnataka",
    description:
      "Runs Anganwadi centres, child-protection services and women's welfare schemes, including the Women Helpline 181.",
    website: "https://wcd.karnataka.gov.in"
  },
  {
    id: "dept-municipal",
    slug: "municipal-administration",
    name: "Municipal Administration Department",
    level: "state",
    state: "Karnataka",
    description:
      "Oversees urban local bodies — BBMP in Bengaluru, city corporations and municipal councils — for property tax, trade licences and civic services.",
    website: "https://mad.karnataka.gov.in"
  },
  {
    id: "dept-panchayat",
    slug: "rural-development-panchayat",
    name: "Rural Development & Panchayat Raj Department",
    level: "state",
    state: "Karnataka",
    description:
      "Supports gram panchayats and taluk panchayats for rural civic services, certificates and beneficiary schemes.",
    website: "https://rdpr.karnataka.gov.in"
  },
  {
    id: "dept-stamps",
    slug: "registration-stamps",
    name: "Department of Registration & Stamps",
    level: "state",
    state: "Karnataka",
    description:
      "Registers property documents, marriages and other instruments through Sub-Registrar offices.",
    website: "https://kaveri.karnataka.gov.in"
  },
  {
    id: "dept-eci",
    slug: "election-commission",
    name: "Election Commission of India",
    level: "central",
    description:
      "Conducts elections and runs voter services — registration, correction of voter details and EPIC (voter ID) — through district election offices.",
    website: "https://www.eci.gov.in"
  },
  {
    id: "dept-judiciary",
    slug: "judiciary",
    name: "Judiciary — District Courts",
    level: "central",
    description:
      "District and taluk courts handle civil and criminal matters; eCourts provides case status and services online.",
    website: "https://ecourts.gov.in"
  },
  {
    id: "dept-post",
    slug: "department-of-posts",
    name: "Department of Posts (India Post)",
    level: "central",
    description:
      "Runs post offices across India offering postal, savings and some citizen services.",
    website: "https://www.indiapost.gov.in"
  }
];

export function getDepartment(idOrSlug: string): Department | undefined {
  return DEPARTMENTS.find((d) => d.id === idOrSlug || d.slug === idOrSlug);
}
