import type { Metadata } from "next";
import { BadgeCheck, Compass, Database, Globe2, HeartHandshake, Landmark, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Disclaimer } from "@/components/ui/Disclaimer";

export const metadata: Metadata = {
  title: "About CivicFind",
  description:
    "CivicFind is an independent civic-information platform that connects citizens to the right government service and office, with verification, sources and official links."
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Government information, intelligently connected"
        description="CivicFind helps citizens discover government services, identify the right department and office, understand requirements, and reach official sources — as an independent platform, not a government website."
      />
      <div className="section-pad pt-12">
        <div className="container-civic space-y-14">
          <SectionHeading
            eyebrow="Mission"
            title="Why CivicFind exists"
            description="Government services are spread across portals, departments and offices. CivicFind connects the dots — so a citizen asking “where do I get an income certificate?” lands on the right service, the right department, and the nearest office, with the official source in hand."
          />

          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { Icon: Compass, title: "Find", body: "Search services, problems, departments or offices in plain language." },
              { Icon: Landmark, title: "Identify", body: "Know which department and office type handles what you need." },
              { Icon: Globe2, title: "Reach official", body: "Every record points to an official government source for applications." },
              { Icon: ShieldCheck, title: "Trust, verified", body: "Verification status, source and last-verified date on every record." }
            ].map(({ Icon, title, body }) => (
              <StaggerItem key={title}>
                <div className="card-civic card-civic-hover h-full p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 text-[15px] font-bold text-navy-900">{title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-navy-600">{body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal>
            <section aria-labelledby="verification">
              <h2 id="verification" className="flex items-center gap-2.5 text-2xl font-bold text-navy-900">
                <BadgeCheck className="h-6 w-6 text-mint-600" aria-hidden /> How information is verified
              </h2>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {[
                  {
                    title: "Sourced",
                    body: "Records are imported or checked against official directories — the Local Government Directory, state portals, data.gov.in and department websites — with the source recorded on each record."
                  },
                  {
                    title: "Dated",
                    body: "Every record shows a last-verified date and a last-updated date. Records are re-checked on a schedule; stale records are flagged for review."
                  },
                  {
                    title: "Honest",
                    body: "Records without a verifiable source stay marked unverified. CivicFind never invents offices, addresses, phone numbers or schemes, and never presents itself as official."
                  }
                ].map((c) => (
                  <div key={c.title} className="rounded-2xl border border-navy-900/8 bg-white p-5">
                    <p className="text-sm font-bold text-navy-900">{c.title}</p>
                    <p className="mt-2 text-[13px] leading-relaxed text-navy-600">{c.body}</p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section aria-labelledby="data">
              <h2 id="data" className="flex items-center gap-2.5 text-2xl font-bold text-navy-900">
                <Database className="h-6 w-6 text-primary-600" aria-hidden /> Data sources & responsible use
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-navy-600">
                <p>
                  CivicFind is designed to import and synchronise data from authoritative sources such as the National
                  Portal of India, the Open Government Data platform, the Local Government Directory, state and district
                  administration websites, and official department websites — respecting API terms, robots policies,
                  licensing and source requirements.
                </p>
                <p>
                  The demonstration dataset shipped with this build is clearly marked sample data. In production,
                  records would be imported from official directories and verified before being marked as verified.
                </p>
                <p>
                  <strong className="font-semibold text-navy-800">Privacy:</strong> CivicFind collects only what you
                  choose to share — saved items and search history when signed in. Location is used only to sort
                  results and is never stored. No Aadhaar, bank or other sensitive data is requested or stored.
                </p>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section aria-labelledby="who">
              <h2 id="who" className="flex items-center gap-2.5 text-2xl font-bold text-navy-900">
                <HeartHandshake className="h-6 w-6 text-saffron-500" aria-hidden /> Who CivicFind is for
              </h2>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-navy-600">
                Citizens looking for certificates, licences, pensions or healthcare; students researching scholarships;
                businesses finding registrations; and anyone who has ever stood in the wrong line at the wrong office.
                CivicFind makes the first step of any government interaction clearer.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <div className="max-w-3xl">
              <Disclaimer />
            </div>
          </Reveal>
        </div>
      </div>
    </>
  );
}
