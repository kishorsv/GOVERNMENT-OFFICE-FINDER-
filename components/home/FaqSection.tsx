import { SectionHeading } from "../ui/SectionHeading";
import { Accordion } from "../ui/Accordion";

const FAQS = [
  {
    question: "What is CivicFind?",
    answer:
      "CivicFind is an independent, India-focused civic-information platform that helps you discover government services, identify the right department or office, understand required documents, and reach official government sources. It combines a service directory, an office directory, an interactive map and an AI assistant."
  },
  {
    question: "Is CivicFind an official government website?",
    answer:
      "No. CivicFind is an independent civic-information platform and is not a government website. It never impersonates the Government of India or any state government, and it always directs you to official government portals for applications, registrations and legally authoritative information."
  },
  {
    question: "How is office information verified?",
    answer:
      "Every record carries a verification status — Verified, Needs Review or Unverified — along with the source organisation, source URL and a last-verified date. Records are meant to be imported or checked against official directories such as the Local Government Directory, state portals and data.gov.in. Verified records rank first in search. You can report incorrect information on any record."
  },
  {
    question: "Can I apply for government services here?",
    answer:
      "No. CivicFind does not process applications, registrations or payments. It helps you find the right service and office, then points you to the relevant official government website where you can actually apply. Never submit applications through unofficial intermediaries."
  },
  {
    question: "How does location search work?",
    answer:
      "You can share your location (used only to sort results by distance and never stored), or search by city, district or PIN code. The map and the list both show distance to each office. If you don't share your location, CivicFind still works — you can search by place name."
  },
  {
    question: "Can I report incorrect information?",
    answer:
      "Yes. Every office and service page has a “Report Incorrect Information” button. Your report goes to our review queue and helps keep the platform accurate. We also show you the official source for every record so you can verify details yourself."
  },
  {
    question: "How do I find a government office near me?",
    answer:
      "Use the search bar (“Find Offices Near Me”), open the interactive map, or describe what you need in the “Where Should I Go?” tool. Results are ranked by relevance, distance and verification status, and every result includes a Get Directions button."
  },
  {
    question: "Can I use CivicFind without an account?",
    answer:
      "Yes. Searching, the map, services, office details and the AI assistant all work without an account. Creating a free My CivicFind account only adds convenience: saving offices and services, and keeping a record of your recent searches."
  }
];

export function FaqSection() {
  return (
    <section className="section-pad bg-white" aria-labelledby="faq">
      <div className="container-civic max-w-3xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Clear answers, honestly"
          description="No fine print — if we don't know, we say so and point you to the official source."
        />
        <Accordion items={FAQS} />
      </div>
    </section>
  );
}
