import type { KnowledgeEntry } from "./types";

/**
 * Civic AI knowledge base.
 *
 * Each entry grounds an answer in an official source. Patterns are matched
 * (lowercased, tokenized) against the user's query; the retrieved entries +
 * matching services/offices form the RAG context for the response. Answers are
 * deliberately general and always point to the official portal.
 */
export const KNOWLEDGE: KnowledgeEntry[] = [
  {
    patterns: ["income certificate", "income proof", "how to get income certificate", "income cert", "salary certificate from government"],
    serviceIds: ["svc-income-certificate"],
    answer:
      "An income certificate is issued by the revenue department of your state. In Karnataka, apply online through Seva Sindhu or visit your taluk office. You'll typically need identity and address proof along with income details.",
    sourceId: "seva-sindhu",
    sourceUrl: "https://sevasindhu.karnataka.gov.in",
    lastVerified: "2026-07-12"
  },
  {
    patterns: ["birth certificate", "register birth", "birth registration", "birth cert", "child birth registration"],
    serviceIds: ["svc-birth-certificate"],
    answer:
      "Births should be registered with the local civil registration authority — the municipal office or gram panchayat — within the prescribed period. Many states, including Karnataka, accept online applications through their citizen portal (Seva Sindhu).",
    sourceId: "seva-sindhu",
    sourceUrl: "https://sevasindhu.karnataka.gov.in",
    lastVerified: "2026-07-15"
  },
  {
    patterns: ["driving licence", "driving license", "learner licence", "how to get driving licence", "dl", "driving test"],
    serviceIds: ["svc-driving-licence"],
    answer:
      "Driving licences are issued by the Transport Department through RTOs. The usual path: apply for a learner's licence online, clear the learner test, then book and pass a driving test at the RTO. Check the Parivahan/state transport portal for the latest process.",
    sourceId: "karnataka-transport",
    sourceUrl: "https://transport.karnataka.gov.in",
    lastVerified: "2026-07-18"
  },
  {
    patterns: ["vehicle registration", "register vehicle", "car registration", "bike registration", "rc book", "registration certificate"],
    serviceIds: ["svc-vehicle-registration"],
    answer:
      "Vehicles are registered at the RTO of the buyer's jurisdiction. New vehicles are often registered by the dealer; used vehicles require transfer of ownership. You'll need the sale invoice, insurance and identity/address proof.",
    sourceId: "karnataka-transport",
    sourceUrl: "https://transport.karnataka.gov.in",
    lastVerified: "2026-07-10"
  },
  {
    patterns: ["government hospital", "hospital near me", "nearest hospital", "government hospital near", "phc", "health centre", "get treatment", "doctor"],
    serviceIds: ["svc-government-hospital"],
    answer:
      "Government hospitals, district hospitals, community health centres and primary health centres provide subsidised care. Search this directory to find the nearest facility, and call 112 in an emergency.",
    sourceId: "karnataka-health",
    sourceUrl: "https://karunadu.karnataka.gov.in/hfw",
    lastVerified: "2026-07-19"
  },
  {
    patterns: ["old age pension", "pension", "senior citizen pension", "pension scheme", "vrudha"],
    serviceIds: ["svc-old-age-pension"],
    answer:
      "Old age pension is provided under the National Social Assistance Programme through state governments. Check your state's age and income criteria, then apply online or at the gram panchayat / social welfare office.",
    sourceId: "karnataka-gov",
    sourceUrl: "https://socialwelfare.karnataka.gov.in",
    lastVerified: "2026-07-02"
  },
  {
    patterns: ["voter id", "voter card", "register to vote", "vote", "electoral roll", "voter registration", "epic"],
    serviceIds: ["svc-voter-id"],
    answer:
      "Register as a voter or update your details through the Election Commission's voter services portal (voters.eci.gov.in) or the voter helpline 1950. Forms 6, 8 and 8A cover new registration, corrections and address changes.",
    sourceId: "ceo-karnataka-voter",
    sourceUrl: "https://voters.eci.gov.in",
    lastVerified: "2026-07-08"
  },
  {
    patterns: ["land records", "rtc", "land extract", "bhoomi", "land document", "land record copy"],
    serviceIds: ["svc-land-record"],
    answer:
      "Land record extracts like the RTC (Record of Rights, Tenancy and Crops) in Karnataka are available online through the Bhoomi portal and at taluk revenue offices. You'll need the survey number and village details.",
    sourceId: "karnataka-gov",
    sourceUrl: "https://bhoomi.karnataka.gov.in",
    lastVerified: "2026-07-06"
  },
  {
    patterns: ["scholarship", "post matric", "student scholarship", "fee reimbursement", "scholarship apply"],
    serviceIds: ["svc-scholarship"],
    answer:
      "Scholarships are applied for through the National Scholarship Portal or your state's portal. Check the scheme deadlines, prepare the required certificates, and have your institution verify the application.",
    sourceId: "india-gov",
    sourceUrl: "https://scholarships.gov.in",
    lastVerified: "2026-07-20"
  },
  {
    patterns: ["ration card", "pds", "food security", "new ration card"],
    serviceIds: ["svc-ration-card"],
    answer:
      "Ration cards are issued under the public distribution system by state food & civil supplies authorities. New applications and corrections are handled online through the state PDS portal or at the designated office.",
    sourceId: "karnataka-gov",
    sourceUrl: "https://ahara.kar.nic.in",
    lastVerified: "2026-06-18"
  },
  {
    patterns: ["fir", "police complaint", "file complaint", "report crime", "complaint"],
    serviceIds: ["svc-fir"],
    answer:
      "In an emergency call 112 or 100. For complaints, visit the police station of jurisdiction or file online where your state supports it. You'll need details of the incident and identity proof.",
    sourceId: "karnataka-gov",
    sourceUrl: "https://police.karnataka.gov.in",
    lastVerified: "2026-07-16"
  },
  {
    patterns: ["case status", "court case", "ecourts", "case number", "hearing date"],
    serviceIds: ["svc-case-status"],
    answer:
      "Check case status, cause lists and orders on the official eCourts portal using your case number / CNR. This is a free official service of the e-Committee, Supreme Court of India.",
    sourceId: "ecourts",
    sourceUrl: "https://ecourts.gov.in",
    lastVerified: "2026-07-07"
  },
  {
    patterns: ["passport", "passport seva", "passport renewal", "apply passport"],
    serviceIds: ["svc-passport"],
    answer:
      "Passport applications are handled by the Ministry of External Affairs through the Passport Seva portal. Complete the online form, pay the fee, book an appointment and visit the Passport Seva Kendra for verification.",
    sourceId: "india-gov",
    sourceUrl: "https://www.passportindia.gov.in",
    lastVerified: "2026-07-09"
  },
  {
    patterns: ["property registration", "sale deed", "sub registrar", "register property", "gift deed"],
    serviceIds: ["svc-property-registration"],
    answer:
      "Property transactions are registered at the Sub-Registrar office of the jurisdiction where the property is located. Book an appointment, execute the deed with witnesses, and apply for mutation afterwards.",
    sourceId: "dept-stamps",
    sourceUrl: "https://kaveri.karnataka.gov.in",
    lastVerified: "2026-07-11"
  },
  {
    patterns: ["where do i apply", "which office", "which department", "who handles", "which office handles", "which department handles"],
    serviceIds: [],
    answer:
      "Tell me which service you need — a certificate, licence, registration or scheme — and I'll find the department and nearby offices for it.",
    sourceId: "india-gov",
    sourceUrl: "https://www.india.gov.in",
    lastVerified: "2026-07-01"
  },
  {
    patterns: ["documents", "what documents", "required documents", "what do i need"],
    serviceIds: [],
    answer:
      "Document requirements vary by service and state. Select the specific service — e.g. 'documents for driving licence' — and I'll show the typical documents with the official source for confirmation.",
    sourceId: "india-gov",
    sourceUrl: "https://www.india.gov.in",
    lastVerified: "2026-07-01"
  },
  {
    patterns: ["disability certificate", "disability", "divyang certificate"],
    serviceIds: ["svc-disability-certificate"],
    answer:
      "A disability certificate is issued by a designated government medical board under the Rights of Persons with Disabilities Act. Obtain medical reports from your treating hospital and submit the application to the board.",
    sourceId: "karnataka-health",
    sourceUrl: "https://sevasindhu.karnataka.gov.in",
    lastVerified: "2026-06-29"
  },
  {
    patterns: ["women helpline", "domestic violence", "women in distress", "helpline for women"],
    serviceIds: ["svc-women-helpline"],
    answer:
      "The Women Helpline 181 is a 24×7 government helpline for women in distress, offering emergency response, counselling and referrals. In an immediate emergency, call 112.",
    sourceId: "india-gov",
    sourceUrl: "https://wcd.nic.in",
    lastVerified: "2026-07-17"
  },
  {
    patterns: ["udyam", "msme", "business registration", "register business"],
    serviceIds: ["svc-udyam"],
    answer:
      "Udyam Registration for MSMEs is free and online at the official Udyam portal using the owner's Aadhaar. Beware of unofficial sites that charge fees.",
    sourceId: "udyam",
    sourceUrl: "https://udyamregistration.gov.in",
    lastVerified: "2026-07-14"
  },
  {
    patterns: ["marriage registration", "register marriage", "marriage certificate"],
    serviceIds: ["svc-marriage-registration"],
    answer:
      "Marriages can be registered under the Special Marriage Act or the Hindu Marriage Act depending on the case. Applications are made at the registrar / Sub-Registrar office, with witnesses and identity documents.",
    sourceId: "seva-sindhu",
    sourceUrl: "https://sevasindhu.karnataka.gov.in",
    lastVerified: "2026-07-05"
  },
  {
    patterns: ["is civicfind official", "official website", "is this government", "government website"],
    serviceIds: [],
    answer:
      "CivicFind is an independent civic-information platform — it is not a government website. It helps you discover services and offices, and always directs you to official government sources for applications and authoritative information.",
    sourceId: "india-gov",
    sourceUrl: "https://www.india.gov.in",
    lastVerified: "2026-07-01"
  }
];
