import type { Source } from "./types";

/**
 * Official sources used across the CivicFind knowledge base.
 *
 * These are real, authoritative government portals. Individual records link
 * to the specific page when available; otherwise they link to the portal root
 * and carry a "last verified" date reflecting when the record was checked.
 */
export const SOURCES: Source[] = [
  {
    id: "india-gov",
    name: "National Portal of India",
    organization: "Government of India",
    url: "https://www.india.gov.in",
    type: "portal",
    note: "Central gateway to Indian government services and information."
  },
  {
    id: "karnataka-gov",
    name: "Karnataka State Portal",
    organization: "Government of Karnataka",
    url: "https://www.karnataka.gov.in",
    type: "portal"
  },
  {
    id: "seva-sindhu",
    name: "Seva Sindhu — Karnataka e-Governance",
    organization: "Government of Karnataka, e-Governance",
    url: "https://sevasindhu.karnataka.gov.in",
    type: "portal",
    note: "Karnataka's consolidated citizen-service portal for online applications."
  },
  {
    id: "karnataka-transport",
    name: "Karnataka Transport Department",
    organization: "Government of Karnataka, Transport Department",
    url: "https://transport.karnataka.gov.in",
    type: "government"
  },
  {
    id: "data-gov",
    name: "Open Government Data Platform India",
    organization: "Government of India",
    url: "https://www.data.gov.in",
    type: "portal"
  },
  {
    id: "india-post",
    name: "India Post",
    organization: "Department of Posts, Ministry of Communications",
    url: "https://www.indiapost.gov.in",
    type: "government"
  },
  {
    id: "eci",
    name: "Election Commission of India",
    organization: "Election Commission of India",
    url: "https://www.eci.gov.in",
    type: "government"
  },
  {
    id: "ceo-karnataka",
    name: "Chief Electoral Officer, Karnataka",
    organization: "Election Commission of India / CEO Karnataka",
    url: "https://ceo.karnataka.gov.in",
    type: "government"
  },
  {
    id: "ecourts",
    name: "eCourts India",
    organization: "e-Committee, Supreme Court of India",
    url: "https://ecourts.gov.in",
    type: "government"
  },
  {
    id: "karnataka-health",
    name: "Karnataka Health & Family Welfare",
    organization: "Government of Karnataka, Health & Family Welfare Department",
    url: "https://karunadu.karnataka.gov.in/hfw",
    type: "government"
  },
  {
    id: "karunaadu-seva",
    name: "Karunaadu Seva — Health Services",
    organization: "Government of Karnataka, Health & Family Welfare Department",
    url: "https://sevasindhu.karnataka.gov.in",
    type: "portal"
  },
  {
    id: "mohrd",
    name: "Ministry of Housing & Urban Affairs",
    organization: "Government of India",
    url: "https://mohua.gov.in",
    type: "government"
  },
  {
    id: "ceo-karnataka-voter",
    name: "Voter Helpline & Voter Services Portal",
    organization: "Election Commission of India",
    url: "https://voters.eci.gov.in",
    type: "portal"
  },
  {
    id: "udyam",
    name: "Udyam Registration Portal",
    organization: "Ministry of Micro, Small & Medium Enterprises, Government of India",
    url: "https://udyamregistration.gov.in",
    type: "portal"
  },
  {
    id: "labour-karnataka",
    name: "Karnataka Labour Department",
    organization: "Government of Karnataka, Labour Department",
    url: "https://labour.karnataka.gov.in",
    type: "government"
  },
  {
    id: "lgd",
    name: "Local Government Directory",
    organization: "Ministry of Panchayati Raj / Government of India",
    url: "https://lgdirectory.gov.in",
    type: "directory"
  },
  {
    id: "ndma",
    name: "National Disaster Management Authority",
    organization: "Government of India",
    url: "https://ndma.gov.in",
    type: "government"
  }
];

export function getSource(id: string): Source | undefined {
  return SOURCES.find((s) => s.id === id);
}
