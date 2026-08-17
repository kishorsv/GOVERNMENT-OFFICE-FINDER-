import type { Service } from "./types";

/**
 * CivicFind services knowledge base.
 *
 * IMPORTANT: This is a curated demonstration dataset. Service descriptions are
 * general in nature; eligibility, documents and process steps vary by state and
 * change over time. Every record links to an official source and shows a
 * "last verified" date. Never treat these as legal/authoritative instructions —
 * the product UI always directs users to the official portal.
 */
export const SERVICES: Service[] = [
  {
    id: "svc-income-certificate",
    slug: "income-certificate",
    name: "Income Certificate",
    category: "Certificates",
    shortDescription: "Proof of annual family income, used for scholarships, fee concessions and welfare schemes.",
    longDescription:
      "An income certificate records the annual income of a household and is commonly required for education fee waivers, scholarships, ration benefits and welfare schemes. The certificate is issued by revenue authorities. Requirements and the issuing workflow differ by state; in Karnataka the application can be submitted through the Seva Sindhu portal or at the taluk office.",
    departmentId: "dept-revenue",
    onlineAvailable: true,
    offlineAvailable: true,
    officeTypes: ["Taluk Office", "Revenue Office", "District Office"],
    documents: [
      { label: "Application form", note: "As prescribed by the state portal or office" },
      { label: "Address proof", note: "Typical: Aadhaar, ration card or utility bill" },
      { label: "Identity proof", note: "Typical: Aadhaar / voter ID" },
      { label: "Income details", note: "Salary slips / self-declaration, as applicable" }
    ],
    process: [
      "Check the requirements published by your state revenue department",
      "Prepare the prescribed documents",
      "Apply online through the state service portal, or visit the taluk office",
      "Track the application through the official portal",
      "Collect the certificate once issued"
    ],
    eligibilityNote: "Eligibility rules vary by state and scheme. Always check the official state portal.",
    howToApply: {
      online: "Seva Sindhu portal (Karnataka) or your state's citizen-service portal.",
      offline: "Taluk Office / Revenue Office of your jurisdiction."
    },
    sourceId: "seva-sindhu",
    sourceUrl: "https://sevasindhu.karnataka.gov.in",
    lastVerified: "2026-07-12",
    keywords: ["income certificate", "income proof", "income cert", "annual income", "income verification"],
    popular: true
  },
  {
    id: "svc-birth-certificate",
    slug: "birth-certificate",
    name: "Birth Certificate",
    category: "Certificates",
    shortDescription: "Official record of a person's birth, needed for school admission, passports and more.",
    longDescription:
      "A birth certificate is issued under the Registration of Births and Deaths Act by the local civil registration authority. Births should be registered within 21 days of occurrence. Delayed registration is possible but involves additional procedure. In Karnataka, online applications are handled through Seva Sindhu.",
    departmentId: "dept-health",
    onlineAvailable: true,
    offlineAvailable: true,
    officeTypes: ["Municipal Office", "Gram Panchayat Office", "District Office"],
    documents: [
      { label: "Birth report from hospital / institution", note: "Where birth occurred in an institution" },
      { label: "Identity proof of parent", note: "Typical: Aadhaar" },
      { label: "Address proof", note: "Typical: ration card / utility bill" },
      { label: "Proof of date of birth", note: "For delayed registration, as prescribed" }
    ],
    process: [
      "Confirm the place of birth (hospital or home)",
      "Register the birth with the local authority within the prescribed period",
      "Apply online (Seva Sindhu in Karnataka) or at the municipal/panchayat office",
      "Pay the prescribed fee if any",
      "Collect the certificate once issued"
    ],
    howToApply: {
      online: "Seva Sindhu portal (Karnataka) → Birth Registration.",
      offline: "Municipal office / gram panchayat of the place of birth."
    },
    sourceId: "seva-sindhu",
    sourceUrl: "https://sevasindhu.karnataka.gov.in",
    lastVerified: "2026-07-15",
    keywords: ["birth certificate", "register birth", "birth registration", "birth cert", "janma dakhala"],
    popular: true
  },
  {
    id: "svc-death-certificate",
    slug: "death-certificate",
    name: "Death Certificate",
    category: "Certificates",
    shortDescription: "Official record of a death, required for inheritance, insurance and pension claims.",
    longDescription:
      "A death certificate is issued by the local registrar under the Registration of Births and Deaths Act. It is needed for legal inheritance, insurance claims, pension and property matters. Registration within 21 days follows the normal process; delayed registration requires additional documentation.",
    departmentId: "dept-health",
    onlineAvailable: true,
    offlineAvailable: true,
    officeTypes: ["Municipal Office", "Gram Panchayat Office"],
    documents: [
      { label: "Death report from hospital / medical certificate", note: "Cause of death certificate where available" },
      { label: "Identity proof of informant", note: "Typical: Aadhaar" },
      { label: "Address proof", note: "Typical: ration card" }
    ],
    process: [
      "Obtain the medical certificate / death report",
      "Register the death with the local authority",
      "Apply online or at the municipal/panchayat office",
      "Collect the certificate once issued"
    ],
    sourceId: "seva-sindhu",
    sourceUrl: "https://sevasindhu.karnataka.gov.in",
    lastVerified: "2026-06-28",
    keywords: ["death certificate", "register death", "death registration"]
  },
  {
    id: "svc-caste-certificate",
    slug: "caste-certificate",
    name: "Caste Certificate",
    category: "Certificates",
    shortDescription: "Certificate used to access reservation benefits and welfare schemes.",
    longDescription:
      "A caste certificate is issued by revenue authorities to members of notified communities for availing reservation benefits in education and employment and for welfare schemes. Rules differ by state; applications in Karnataka are filed online through Seva Sindhu or at the taluk office.",
    departmentId: "dept-revenue",
    onlineAvailable: true,
    offlineAvailable: true,
    officeTypes: ["Taluk Office", "Revenue Office", "District Office"],
    documents: [
      { label: "Application form", note: "As prescribed" },
      { label: "Identity & address proof", note: "Typical: Aadhaar, ration card" },
      { label: "Community declaration", note: "As prescribed by the state" }
    ],
    process: [
      "Check the state-specific rules for caste certificates",
      "Apply online through the state portal or at the taluk office",
      "Track the application online",
      "Collect the certificate once issued"
    ],
    sourceId: "seva-sindhu",
    sourceUrl: "https://sevasindhu.karnataka.gov.in",
    lastVerified: "2026-06-30",
    keywords: ["caste certificate", "caste cert", "community certificate"]
  },
  {
    id: "svc-residence-certificate",
    slug: "residence-certificate",
    name: "Domicile / Residence Certificate",
    category: "Certificates",
    shortDescription: "Proof of residence in a state, used for admissions and scheme eligibility.",
    longDescription:
      "A residence/domicile certificate establishes that a person resides in a particular state or region. It is often required for education reservations and state schemes. Issuance is handled by revenue authorities; the exact procedure varies by state.",
    departmentId: "dept-revenue",
    onlineAvailable: true,
    offlineAvailable: true,
    officeTypes: ["Taluk Office", "Revenue Office"],
    documents: [
      { label: "Application form", note: "As prescribed" },
      { label: "Identity proof", note: "Typical: Aadhaar" },
      { label: "Residence proof", note: "Typical: ration card, rent agreement or utility bill" }
    ],
    process: [
      "Check state-specific requirements",
      "Apply online or at the taluk office",
      "Track and collect the certificate once issued"
    ],
    sourceId: "seva-sindhu",
    sourceUrl: "https://sevasindhu.karnataka.gov.in",
    lastVerified: "2026-06-25",
    keywords: ["residence certificate", "domicile", "residence proof", "nativity certificate"]
  },
  {
    id: "svc-marriage-registration",
    slug: "marriage-registration",
    name: "Marriage Registration",
    category: "Certificates",
    shortDescription: "Legal registration of a marriage under the applicable marriage act.",
    longDescription:
      "Marriages can be registered under the Special Marriage Act or the Hindu Marriage Act, depending on the case. Registration provides legal proof of marriage needed for passports, visas, joint accounts and other purposes. Applications are handled by the registrar (in Karnataka, through Seva Sindhu and Sub-Registrar offices).",
    departmentId: "dept-stamps",
    onlineAvailable: true,
    offlineAvailable: true,
    officeTypes: ["Sub-Registrar Office", "Registrar of Marriages"],
    documents: [
      { label: "Application form", note: "Signed by both parties" },
      { label: "Proof of date of birth", note: "Typical: birth certificate / 10th marks card" },
      { label: "Address proof of both parties", note: "Typical: Aadhaar, voter ID" },
      { label: "Photographs", note: "As prescribed" },
      { label: "Witnesses", note: "Per the applicable act" }
    ],
    process: [
      "Check which marriage act applies to you",
      "Complete the prescribed application with witnesses",
      "Apply online (Seva Sindhu) or at the registrar's office",
      "Complete verification as scheduled",
      "Collect the marriage certificate"
    ],
    sourceId: "seva-sindhu",
    sourceUrl: "https://sevasindhu.karnataka.gov.in",
    lastVerified: "2026-07-05",
    keywords: ["marriage registration", "register marriage", "marriage certificate", "special marriage act"]
  },
  {
    id: "svc-driving-licence",
    slug: "driving-licence",
    name: "Driving Licence",
    category: "Transport",
    shortDescription: "Licence to drive motor vehicles, issued by the Regional Transport Office.",
    longDescription:
      "A driving licence is issued by the Transport Department through Regional Transport Offices (RTOs). Applicants first obtain a learner's licence, then a driving test leads to a permanent licence. In Karnataka, applications and appointments are handled through the Sarathi/Parivahan portals and the transport department website.",
    departmentId: "dept-transport",
    onlineAvailable: true,
    offlineAvailable: true,
    officeTypes: ["RTO", "Driving Licence Services"],
    documents: [
      { label: "Application form", note: "Form 2 / online application" },
      { label: "Proof of age & identity", note: "Typical: Aadhaar, birth certificate, passport" },
      { label: "Proof of address", note: "Typical: Aadhaar, utility bill" },
      { label: "Passport photographs", note: "As prescribed" }
    ],
    process: [
      "Apply for a learner's licence online (Parivahan / state portal)",
      "Clear the learner's licence test",
      "Book a slot for the driving test",
      "Appear for the driving test at the RTO",
      "Receive the permanent licence once approved"
    ],
    sourceId: "karnataka-transport",
    sourceUrl: "https://transport.karnataka.gov.in",
    lastVerified: "2026-07-18",
    keywords: ["driving licence", "driving license", "dl", "learner licence", "driving test", "rto licence"],
    popular: true
  },
  {
    id: "svc-vehicle-registration",
    slug: "vehicle-registration",
    name: "Vehicle Registration",
    category: "Transport",
    shortDescription: "Registration of new or used vehicles with the RTO, producing a registration certificate (RC).",
    longDescription:
      "Motor vehicles must be registered with the Transport Department before they can ply on roads. Registration is done at the RTO of the buyer's jurisdiction. New vehicles are often registered by dealers; used vehicles require transfer of ownership (Form 29/30).",
    departmentId: "dept-transport",
    onlineAvailable: true,
    offlineAvailable: true,
    officeTypes: ["RTO", "Vehicle Registration"],
    documents: [
      { label: "Form 20 / 21 (new / used vehicle)", note: "As applicable" },
      { label: "Invoice / sale certificate", note: "From the dealer" },
      { label: "Insurance policy", note: "Valid third-party or comprehensive" },
      { label: "Roadworthiness / PUC certificate", note: "As applicable" },
      { label: "Identity & address proof", note: "Typical: Aadhaar" }
    ],
    process: [
      "Pay road tax & fees as applicable",
      "Submit the registration application (often via dealer for new vehicles)",
      "Complete RTO inspection where required",
      "Receive the Registration Certificate (RC)"
    ],
    sourceId: "karnataka-transport",
    sourceUrl: "https://transport.karnataka.gov.in",
    lastVerified: "2026-07-10",
    keywords: ["vehicle registration", "register vehicle", "rc", "registration certificate", "car registration", "bike registration"],
    popular: true
  },
  {
    id: "svc-puc-certificate",
    slug: "pollution-control-certificate",
    name: "Pollution Under Control (PUC) Certificate",
    category: "Transport",
    shortDescription: "Proof that a vehicle meets emission norms, renewed periodically.",
    longDescription:
      "A PUC certificate certifies that a vehicle's emissions are within permissible limits. It is required for driving on public roads and for RC renewal, insurance and other transactions.",
    departmentId: "dept-transport",
    onlineAvailable: false,
    offlineAvailable: true,
    officeTypes: ["Authorised PUC Centres", "RTO"],
    documents: [
      { label: "Vehicle RC", note: "Current registration certificate" },
      { label: "Existing PUC (for renewal)", note: "If renewing" }
    ],
    process: [
      "Visit an authorised PUC test centre with the vehicle",
      "Complete the emission test",
      "Receive the PUC certificate"
    ],
    sourceId: "karnataka-transport",
    sourceUrl: "https://transport.karnataka.gov.in",
    lastVerified: "2026-06-20",
    keywords: ["puc", "pollution certificate", "emission test", "puc certificate"]
  },
  {
    id: "svc-ration-card",
    slug: "ration-card",
    name: "Ration Card (New / Correction)",
    category: "Identity",
    shortDescription: "Food-security entitlement card issued under the public distribution system.",
    longDescription:
      "A ration card entitles households to subsidised food grains under the National Food Security Act. New applications, corrections and deletions are handled by food & civil supplies authorities through the state PDS portal.",
    departmentId: "dept-panchayat",
    onlineAvailable: true,
    offlineAvailable: true,
    officeTypes: ["Food & Civil Supplies Office", "Municipal Office", "Gram Panchayat Office"],
    documents: [
      { label: "Application form", note: "Online or prescribed form" },
      { label: "Identity & address proof of head of family", note: "Typical: Aadhaar, utility bill" },
      { label: "Family member details", note: "As per the application" }
    ],
    process: [
      "Check the state PDS portal for eligibility",
      "Apply online or at the food & civil supplies office",
      "Track the application",
      "Collect the ration card once issued"
    ],
    sourceId: "karnataka-gov",
    sourceUrl: "https://ahara.kar.nic.in",
    lastVerified: "2026-06-18",
    keywords: ["ration card", "ration", "pds", "food security", "new ration card"]
  },
  {
    id: "svc-voter-id",
    slug: "voter-id",
    name: "Voter ID (New / Correction)",
    category: "Identity",
    shortDescription: "Register as a voter or update details in the electoral roll.",
    longDescription:
      "Eligible citizens can register as voters, correct their details or change their constituency through the Election Commission's voter services portal (Voter Helpline 1950). Applications are also accepted at designated centres during special campaigns.",
    departmentId: "dept-eci",
    onlineAvailable: true,
    offlineAvailable: true,
    officeTypes: ["District Election Office", "Designated Voter Centres"],
    documents: [
      { label: "Form 6 / 8 / 8A", note: "New registration / correction / shift" },
      { label: "Identity proof", note: "Typical: Aadhaar, passport, PAN" },
      { label: "Address proof", note: "Typical: utility bill, bank passbook" },
      { label: "Photograph", note: "As prescribed" }
    ],
    process: [
      "Fill the appropriate form on the voter services portal",
      "Upload supporting documents",
      "Track the application online",
      "Receive the EPIC once approved"
    ],
    sourceId: "ceo-karnataka-voter",
    sourceUrl: "https://voters.eci.gov.in",
    lastVerified: "2026-07-08",
    keywords: ["voter id", "vote", "voter registration", "epic", "voter card", "electoral roll"],
    popular: true
  },
  {
    id: "svc-aadhaar",
    slug: "aadhaar-update",
    name: "Aadhaar Update (Address / Details)",
    category: "Identity",
    shortDescription: "Update address or demographic details in the Aadhaar record.",
    longDescription:
      "Aadhaar holders can update their address and other details through the UIDAI portal, by post, or at Aadhaar enrolment centres. Address updates can also be done online with valid supporting documents.",
    departmentId: "dept-revenue",
    onlineAvailable: true,
    offlineAvailable: true,
    officeTypes: ["Aadhaar Enrolment Centre", "Post Office (selected)"],
    documents: [
      { label: "Supporting proof", note: "Valid address / identity proof per UIDAI list" },
      { label: "Existing Aadhaar", note: "For identity verification" }
    ],
    process: [
      "Log in to the UIDAI self-service portal",
      "Submit the update request with supporting proof",
      "Track the status; collect the updated Aadhaar",
      "Free address updates are periodically offered — check UIDAI announcements"
    ],
    sourceId: "india-gov",
    sourceUrl: "https://uidai.gov.in",
    lastVerified: "2026-06-22",
    keywords: ["aadhaar", "aadhaar update", "aadhaar address change", "uidai"]
  },
  {
    id: "svc-pension-old-age",
    slug: "old-age-pension",
    name: "Old Age Pension",
    category: "Social Security",
    shortDescription: "Monthly pension for senior citizens under the National Social Assistance Programme.",
    longDescription:
      "Old age pension provides monthly financial assistance to eligible senior citizens under the National Social Assistance Programme (NSAP), administered by state governments. Applications are typically submitted through the state portal or at the gram panchayat / taluk office.",
    departmentId: "dept-social-welfare",
    onlineAvailable: true,
    offlineAvailable: true,
    officeTypes: ["Social Welfare Office", "Gram Panchayat Office", "Taluk Office"],
    documents: [
      { label: "Application form", note: "As prescribed by the state" },
      { label: "Age proof", note: "Typical: birth certificate, school record, Aadhaar" },
      { label: "Bank account details", note: "For direct benefit transfer" },
      { label: "Income declaration", note: "As applicable" }
    ],
    process: [
      "Check the age and income criteria for your state",
      "Apply online or at the panchayat / social welfare office",
      "Track the application",
      "Pension is credited via DBT once approved"
    ],
    sourceId: "karnataka-gov",
    sourceUrl: "https://socialwelfare.karnataka.gov.in",
    lastVerified: "2026-07-02",
    keywords: ["old age pension", "pension", "senior citizen pension", "vrudha pension"],
    popular: true
  },
  {
    id: "svc-scholarship",
    slug: "scholarship",
    name: "Scholarship (Post-Matric / Merit)",
    category: "Education",
    shortDescription: "Financial support for students from eligible communities and income groups.",
    longDescription:
      "State and central scholarships support students from eligible categories for post-matric and higher education. Applications are submitted through the National Scholarship Portal or the state scholarship portal, with documents verified by the institution and department.",
    departmentId: "dept-social-welfare",
    onlineAvailable: true,
    offlineAvailable: true,
    officeTypes: ["Social Welfare Office", "Education Department Office"],
    documents: [
      { label: "Application on the scholarship portal", note: "NSP / state portal" },
      { label: "Income certificate", note: "Where required" },
      { label: "Caste / category certificate", note: "Where applicable" },
      { label: "Bank account details", note: "For DBT" },
      { label: "Institution details", note: "Institute verification code" }
    ],
    process: [
      "Check eligibility and deadlines on the scholarship portal",
      "Apply before the deadline",
      "Get the application verified by the institution",
      "Track sanction through the portal"
    ],
    sourceId: "india-gov",
    sourceUrl: "https://scholarships.gov.in",
    lastVerified: "2026-07-20",
    keywords: ["scholarship", "post matric", "student scholarship", "nsp", "fee reimbursement"],
    popular: true
  },
  {
    id: "svc-land-record",
    slug: "land-records",
    name: "Land Records (RTC / Extract)",
    category: "Land",
    shortDescription: "Obtain a copy of land records such as the Record of Rights, Tenancy and Crops (RTC).",
    longDescription:
      "Landowners can obtain extracts of land records — in Karnataka, the RTC (Record of Rights, Tenancy and Crops) — through the state land records portal or at the taluk revenue office. These extracts are used for loans, sale transactions and dispute resolution.",
    departmentId: "dept-revenue",
    onlineAvailable: true,
    offlineAvailable: true,
    officeTypes: ["Taluk Office", "Revenue Office", "Village Accountant Office"],
    documents: [
      { label: "Land details", note: "Survey number, village, khata details" },
      { label: "Identity proof", note: "Typical: Aadhaar" }
    ],
    process: [
      "Look up the land record online (Bhoomi in Karnataka)",
      "Download the extract or collect a certified copy",
      "Get a signature from the jurisdictional officer where a certified copy is needed"
    ],
    sourceId: "karnataka-gov",
    sourceUrl: "https://bhoomi.karnataka.gov.in",
    lastVerified: "2026-07-06",
    keywords: ["land records", "rtc", "bhoomi", "land extract", "khata", "land document"],
    popular: true
  },
  {
    id: "svc-property-registration",
    slug: "property-registration",
    name: "Property Registration (Sale / Gift)",
    category: "Land",
    shortDescription: "Register sale, gift and other property documents at the Sub-Registrar office.",
    longDescription:
      "Immovable property transactions are registered under the Registration Act at the Sub-Registrar office of the jurisdiction where the property is located. Registration provides legal validity and is required for mutation of records.",
    departmentId: "dept-stamps",
    onlineAvailable: true,
    offlineAvailable: true,
    officeTypes: ["Sub-Registrar Office"],
    documents: [
      { label: "Title documents", note: "Previous sale deed, khata extract" },
      { label: "Identity proof of parties", note: "Typical: Aadhaar, PAN" },
      { label: "Encumbrance certificate", note: "Where required" },
      { label: "Witnesses", note: "Two witnesses per the Act" }
    ],
    process: [
      "Draft the deed and estimate stamp duty",
      "Book an appointment at the Sub-Registrar office",
      "Execute the deed before the Sub-Registrar with witnesses",
      "Collect the registered deed; apply for mutation afterwards"
    ],
    sourceId: "dept-stamps",
    sourceUrl: "https://kaveri.karnataka.gov.in",
    lastVerified: "2026-07-11",
    keywords: ["property registration", "sale deed", "sub registrar", "gift deed", "registration of property"]
  },
  {
    id: "svc-employment-registration",
    slug: "employment-registration",
    name: "Employment Registration",
    category: "Employment",
    shortDescription: "Register with the employment exchange to access job-matching services.",
    longDescription:
      "Job seekers can register with the state employment exchange to receive job referrals and skill-related support. Registration is increasingly online through the National Career Service (NCS) portal or the state employment portal.",
    departmentId: "dept-labour",
    onlineAvailable: true,
    offlineAvailable: true,
    officeTypes: ["Employment Exchange", "District Employment Office"],
    documents: [
      { label: "Application on NCS / state portal", note: "Online registration" },
      { label: "Educational qualifications", note: "Certificates for verification" },
      { label: "Identity proof", note: "Typical: Aadhaar" }
    ],
    process: [
      "Register on the National Career Service portal or state employment portal",
      "Complete your profile with qualifications",
      "Renew the registration periodically if required"
    ],
    sourceId: "india-gov",
    sourceUrl: "https://www.ncs.gov.in",
    lastVerified: "2026-06-27",
    keywords: ["employment registration", "job seeker", "employment exchange", "ncs", "job registration"]
  },
  {
    id: "svc-udyam",
    slug: "udyam-registration",
    name: "Udyam Registration (MSME)",
    category: "Business",
    shortDescription: "Official registration for micro, small and medium enterprises.",
    longDescription:
      "Udyam Registration (earlier MSME registration) provides enterprises with an official identity and eligibility for schemes. Registration is free and online through the official Udyam portal.",
    departmentId: "dept-labour",
    onlineAvailable: true,
    offlineAvailable: false,
    officeTypes: [],
    documents: [
      { label: "Aadhaar of the owner", note: "Required for registration" },
      { label: "Business details", note: "Activity, investment, turnover" },
      { label: "Bank details (optional)", note: "For scheme benefits" }
    ],
    process: [
      "Visit the official Udyam portal",
      "Complete the online form with Aadhaar",
      "Receive the Udyam Registration Number"
    ],
    sourceId: "udyam",
    sourceUrl: "https://udyamregistration.gov.in",
    lastVerified: "2026-07-14",
    keywords: ["udyam", "msme", "business registration", "udyog aadhaar", "small business"]
  },
  {
    id: "svc-fir",
    slug: "police-complaint-fir",
    name: "Police Complaint / FIR",
    category: "Public Safety",
    shortDescription: "Register a police complaint or file an FIR at the police station of jurisdiction.",
    longDescription:
      "Citizens can register complaints with the police — in person at the police station of the jurisdiction, or online for certain complaint categories through the state citizen portal. FIRs are registered for cognizable offences.",
    departmentId: "dept-home",
    onlineAvailable: true,
    offlineAvailable: true,
    officeTypes: ["Police Station", "Cyber Crime / Online Complaint"],
    documents: [
      { label: "Details of the incident", note: "Date, place, facts" },
      { label: "Identity proof of complainant", note: "Typical: Aadhaar" },
      { label: "Supporting evidence", note: "Photos, documents, if any" }
    ],
    process: [
      "For emergencies, call 112 or 100 first",
      "Visit the police station of jurisdiction or file online where available",
      "Obtain the complaint acknowledgement / FIR copy",
      "Follow up through the official system"
    ],
    sourceId: "karnataka-gov",
    sourceUrl: "https://police.karnataka.gov.in",
    lastVerified: "2026-07-16",
    keywords: ["fir", "police complaint", "complaint", "police", "cyber complaint"],
    popular: true
  },
  {
    id: "svc-government-hospital",
    slug: "government-hospital",
    name: "Government Hospital Services",
    category: "Healthcare",
    shortDescription: "Outpatient, inpatient and emergency care at government hospitals and health centres.",
    longDescription:
      "Government hospitals, district hospitals, community health centres (CHCs) and primary health centres (PHCs) provide subsidised healthcare. Services vary by facility level; emergency care is available at designated hospitals. Citizen health services in Karnataka can be explored through the health department portal.",
    departmentId: "dept-health",
    onlineAvailable: false,
    offlineAvailable: true,
    officeTypes: ["Government Hospital", "District Hospital", "Primary Health Centre", "Community Health Centre"],
    documents: [
      { label: "Identity proof", note: "Typical: Aadhaar, voter ID" },
      { label: "Referral letter", note: "For higher centres, where applicable" }
    ],
    process: [
      "Identify the nearest facility with the service you need",
      "Visit the OPD / emergency as applicable",
      "Carry identity documents and any referral letters"
    ],
    sourceId: "karnataka-health",
    sourceUrl: "https://karunadu.karnataka.gov.in/hfw",
    lastVerified: "2026-07-19",
    keywords: ["government hospital", "hospital", "phc", "chc", "health centre", "treatment", "doctor"],
    popular: true
  },
  {
    id: "svc-disability-certificate",
    slug: "disability-certificate",
    name: "Disability Certificate",
    category: "Welfare",
    shortDescription: "Certificate of disability issued by a government medical board.",
    longDescription:
      "A disability certificate is issued by designated government medical boards and is required to access disability benefits, concessions and schemes. The procedure is governed by the Rights of Persons with Disabilities Act, 2016.",
    departmentId: "dept-social-welfare",
    onlineAvailable: true,
    offlineAvailable: true,
    officeTypes: ["District Hospital / Medical Board", "Social Welfare Office", "District Disability Office"],
    documents: [
      { label: "Application form", note: "As prescribed" },
      { label: "Medical reports", note: "From the treating hospital" },
      { label: "Identity & address proof", note: "Typical: Aadhaar" },
      { label: "Photographs", note: "As prescribed" }
    ],
    process: [
      "Obtain medical reports from the treating hospital",
      "Submit the application to the medical board",
      "Appear before the board if required",
      "Collect the disability certificate once issued"
    ],
    sourceId: "karnataka-health",
    sourceUrl: "https://sevasindhu.karnataka.gov.in",
    lastVerified: "2026-06-29",
    keywords: ["disability certificate", "disability", "divyang", "medical board"]
  },
  {
    id: "svc-gram-panchayat-services",
    slug: "gram-panchayat-services",
    name: "Gram Panchayat Services",
    category: "Housing",
    shortDescription: "Local rural civic services — certificates, property tax and beneficiary schemes.",
    longDescription:
      "Gram panchayats handle local rural administration: issuing certificates, collecting property tax, maintaining civic infrastructure and implementing state beneficiary schemes. Visit your gram panchayat office for services in your village.",
    departmentId: "dept-panchayat",
    onlineAvailable: false,
    offlineAvailable: true,
    officeTypes: ["Gram Panchayat Office", "Panchayat Office"],
    documents: [
      { label: "Identity proof", note: "Typical: Aadhaar" },
      { label: "Scheme-specific documents", note: "As applicable" }
    ],
    process: [
      "Identify the panchayat office for your village",
      "Visit with the required documents",
      "Follow up per the office's timeline"
    ],
    sourceId: "karnataka-gov",
    sourceUrl: "https://rdpr.karnataka.gov.in",
    lastVerified: "2026-06-24",
    keywords: ["gram panchayat", "panchayat", "village office", "rural services"]
  },
  {
    id: "svc-trade-licence",
    slug: "trade-licence",
    name: "Trade Licence (BBMP / Municipal)",
    category: "Business",
    shortDescription: "Licence to run a business within a municipal jurisdiction.",
    longDescription:
      "Businesses operating within a municipal area need a trade licence from the municipal body. In Bengaluru, applications are handled by BBMP through its online portal. Fees and requirements vary by trade and location.",
    departmentId: "dept-municipal",
    onlineAvailable: true,
    offlineAvailable: true,
    officeTypes: ["Municipal Office", "BBMP Zonal Office"],
    documents: [
      { label: "Application form", note: "Online or prescribed form" },
      { label: "Property documents", note: "Khata / tenancy proof" },
      { label: "Identity proof", note: "Typical: Aadhaar" },
      { label: "Trade details", note: "Nature of business, premises info" }
    ],
    process: [
      "Check the municipal portal for requirements",
      "Submit the application online or at the zonal office",
      "Complete the inspection if required",
      "Collect the licence"
    ],
    sourceId: "karnataka-gov",
    sourceUrl: "https://bbmp.gov.in",
    lastVerified: "2026-06-21",
    keywords: ["trade licence", "business licence", "bbmp licence", "shop licence"]
  },
  {
    id: "svc-property-tax",
    slug: "property-tax",
    name: "Property Tax (Payment / Assessment)",
    category: "Revenue",
    shortDescription: "Pay or assess property tax on buildings within municipal limits.",
    longDescription:
      "Property owners in urban areas pay property tax to the municipal body. In Bengaluru, property tax can be assessed and paid online through BBMP's portal; arrears, revisions and e-Khata services are also available online.",
    departmentId: "dept-municipal",
    onlineAvailable: true,
    offlineAvailable: true,
    officeTypes: ["Municipal Office", "BBMP Zonal Office"],
    documents: [
      { label: "Property details", note: "PID number / khata" },
      { label: "Previous tax receipts", note: "For revision cases" }
    ],
    process: [
      "Assess the tax online or at the zonal office",
      "Pay the tax online or at designated counters",
      "Download the receipt / e-Khata"
    ],
    sourceId: "karnataka-gov",
    sourceUrl: "https://bbmp.gov.in",
    lastVerified: "2026-07-03",
    keywords: ["property tax", "bbmp tax", "tax payment", "e-khata"]
  },
  {
    id: "svc-agriculture-schemes",
    slug: "agriculture-schemes",
    name: "Agriculture Schemes & Subsidies",
    category: "Agriculture",
    shortDescription: "Information and applications for farmer schemes, subsidies and extension services.",
    longDescription:
      "District agriculture offices implement state and central farmer schemes — subsidies, seeds, equipment, crop insurance and extension services. Applications are made through the state agriculture portal or the district agriculture office.",
    departmentId: "dept-agriculture",
    onlineAvailable: true,
    offlineAvailable: true,
    officeTypes: ["Agriculture Office", "Horticulture Office", "Farmer Services Centre"],
    documents: [
      { label: "Land records", note: "RTC / land extract" },
      { label: "Identity proof", note: "Typical: Aadhaar" },
      { label: "Bank account details", note: "For DBT" }
    ],
    process: [
      "Check current scheme notifications",
      "Apply online or at the district agriculture office",
      "Track the application"
    ],
    sourceId: "karnataka-gov",
    sourceUrl: "https://agriculture.karnataka.gov.in",
    lastVerified: "2026-06-26",
    keywords: ["agriculture scheme", "farmer scheme", "subsidy", "crop insurance", "agriculture office"]
  },
  {
    id: "svc-case-status",
    slug: "court-case-status",
    name: "Court Case Status (eCourts)",
    category: "Public Safety",
    shortDescription: "Check the status of a court case through the eCourts portal.",
    longDescription:
      "Litigants can check case status, cause lists and orders through the national eCourts portal using the case number and court details. This is an official, free service of the e-Committee, Supreme Court of India.",
    departmentId: "dept-judiciary",
    onlineAvailable: true,
    offlineAvailable: false,
    officeTypes: [],
    documents: [
      { label: "Case number", note: "CNR number or case number + court" }
    ],
    process: [
      "Visit the eCourts portal",
      "Enter the case number / CNR",
      "View case status, orders and next hearing"
    ],
    sourceId: "ecourts",
    sourceUrl: "https://ecourts.gov.in",
    lastVerified: "2026-07-07",
    keywords: ["case status", "court case", "ecourts", "court", "hearing", "case number"]
  },
  {
    id: "svc-passport",
    slug: "passport",
    name: "Passport Services",
    category: "Identity",
    shortDescription: "Apply for or renew an Indian passport through the official Passport Seva system.",
    longDescription:
      "Passport applications are handled by the Ministry of External Affairs through the Passport Seva portal and Passport Seva Kendras (PSKs). Applications require an online form, fee payment and an appointment at the PSK.",
    departmentId: "dept-home",
    onlineAvailable: true,
    offlineAvailable: true,
    officeTypes: ["Passport Seva Kendra"],
    documents: [
      { label: "Online application (Passport Seva)", note: "Form + fee payment" },
      { label: "Proof of date of birth", note: "Typical: birth certificate, school record" },
      { label: "Address proof", note: "Typical: Aadhaar, utility bill" },
      { label: "Photographs", note: "As prescribed" }
    ],
    process: [
      "Apply online on the Passport Seva portal",
      "Pay the fee and book an appointment",
      "Visit the Passport Seva Kendra for verification",
      "Receive the passport / track delivery"
    ],
    sourceId: "india-gov",
    sourceUrl: "https://www.passportindia.gov.in",
    lastVerified: "2026-07-09",
    keywords: ["passport", "passport seva", "passport renewal", "psk"]
  },
  {
    id: "svc-school-admission",
    slug: "school-admission",
    name: "Government School Admission",
    category: "Education",
    shortDescription: "Admission to government schools under the Right to Education Act.",
    longDescription:
      "Government schools admit students under the Right to Education (RTE) Act, with the 25% reservation for economically weaker sections. Admission seasons and procedures are notified by the education department each year.",
    departmentId: "dept-education",
    onlineAvailable: true,
    offlineAvailable: true,
    officeTypes: ["Government School", "Education Department Office"],
    documents: [
      { label: "Birth certificate / age proof", note: "As applicable" },
      { label: "Address proof", note: "Typical: Aadhaar, ration card" },
      { label: "Category certificate (if applicable)", note: "For RTE quota" }
    ],
    process: [
      "Check the admission notification for the academic year",
      "Apply online (state portal) or at the school",
      "Complete document verification",
      "Confirm admission"
    ],
    sourceId: "karnataka-gov",
    sourceUrl: "https://schooleducation.karnataka.gov.in",
    lastVerified: "2026-07-01",
    keywords: ["school admission", "government school", "rte", "school"]
  },
  {
    id: "svc-death-registration-note",
    slug: "nativity-school-records",
    name: "School Records / TC",
    category: "Education",
    shortDescription: "Transfer certificate, marks cards and school record extracts.",
    longDescription:
      "Students may need transfer certificates, study certificates and marks cards for admissions, jobs and various applications. These are issued by the school or college where the student studied; procedures vary by institution and board.",
    departmentId: "dept-education",
    onlineAvailable: false,
    offlineAvailable: true,
    officeTypes: ["Government School", "Education Department Office"],
    documents: [
      { label: "Identity proof", note: "Typical: Aadhaar" },
      { label: "Proof of enrollment", note: "Admission details / register number" }
    ],
    process: [
      "Contact the school/college's administrative office",
      "Request the TC / study certificate in writing",
      "Collect the document once processed"
    ],
    sourceId: "karnataka-gov",
    sourceUrl: "https://schooleducation.karnataka.gov.in",
    lastVerified: "2026-06-19",
    keywords: ["transfer certificate", "tc", "marks card", "school records", "study certificate"]
  },
  {
    id: "svc-women-helpline",
    slug: "women-helpline",
    name: "Women Helpline (181)",
    category: "Public Safety",
    shortDescription: "24×7 helpline for women in distress, with emergency and counselling support.",
    longDescription:
      "The Women Helpline 181 is a government helpline for women in distress, offering emergency response, counselling and referral to support services. It is a national helpline under the Ministry of Women & Child Development.",
    departmentId: "dept-wcd",
    onlineAvailable: false,
    offlineAvailable: false,
    officeTypes: ["Women & Child Development Office"],
    documents: [],
    process: ["Call 181 for immediate support", "A trained responder assesses the situation and refers to services"],
    sourceId: "india-gov",
    sourceUrl: "https://wcd.nic.in",
    lastVerified: "2026-07-17",
    keywords: ["women helpline", "181", "women distress", "domestic violence", "help"]
  },
  {
    id: "svc-election-voter-services",
    slug: "voter-services",
    name: "Voter Services (Search / Helpline)",
    category: "Public Safety",
    shortDescription: "Search the electoral roll, locate polling booths and reach the voter helpline.",
    longDescription:
      "The Election Commission's voter portal lets you search your name in the electoral roll, find your polling station and access the national voter helpline 1950 for registration and correction queries.",
    departmentId: "dept-eci",
    onlineAvailable: true,
    offlineAvailable: false,
    officeTypes: ["District Election Office"],
    documents: [],
    process: ["Visit voters.eci.gov.in or call 1950", "Use the roll search / polling station locator"],
    sourceId: "ceo-karnataka-voter",
    sourceUrl: "https://voters.eci.gov.in",
    lastVerified: "2026-07-13",
    keywords: ["voter services", "voter helpline", "polling booth", "1950", "electoral roll search"]
  }
];

export const POPULAR_SERVICE_IDS = [
  "svc-income-certificate",
  "svc-driving-licence",
  "svc-birth-certificate",
  "svc-ration-card",
  "svc-old-age-pension",
  "svc-vehicle-registration",
  "svc-voter-id",
  "svc-land-record"
];

export function getService(id: string): Service | undefined {
  return SERVICES.find((s) => s.id === id);
}

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
