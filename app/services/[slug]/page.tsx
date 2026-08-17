import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Building2,
  CalendarClock,
  CheckCircle2,
  FileText,
  Globe,
  Landmark,
  Monitor,
  ShieldCheck,
  Store,
  Users
} from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { getDepartment } from "@/data/departments";
import { getSource } from "@/data/sources";
import { Reveal } from "@/components/ui/Reveal";
import { Stepper } from "@/components/ui/Stepper";
import { SourceCard } from "@/components/ui/SourceCard";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { NearbyOffices } from "@/components/services/NearbyOffices";
import { ReportForm } from "@/components/report/ReportForm";
import { SaveButton } from "@/components/dashboard/SaveButton";
import { PageHero } from "@/components/layout/PageHero";
import { OFFICE_CATEGORIES } from "@/data/types";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const service = getServiceBySlug(params.slug);
  if (!service) return {};
  const dept = getDepartment(service.departmentId);
  return {
    title: `${service.name} — Government Service`,
    description: `${service.shortDescription} Department: ${dept?.name ?? "Government"}. See required documents, process, relevant offices and the official source.`,
    openGraph: {
      title: `${service.name} · CivicFind`,
      description: service.shortDescription
    }
  };
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();
  const dept = getDepartment(service.departmentId);
  const source = getSource(service.sourceId);
  const relevantCategories = service.officeTypes.map((ot) =>
    OFFICE_CATEGORIES.find((c) => c.label.toLowerCase() === ot.toLowerCase().split(" ")[0])
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "GovernmentService",
    name: service.name,
    serviceType: service.category,
    description: service.shortDescription,
    provider: { "@type": "GovernmentOrganization", name: dept?.name ?? "Government", url: dept?.website ?? source?.url }
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow={service.category}
        title={service.name}
        description={service.shortDescription}
      >
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white/85">
            <Landmark className="h-3.5 w-3.5 text-primary-300" aria-hidden /> {dept?.name ?? "Government Department"}
          </span>
          {service.onlineAvailable && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-mint-400/25 bg-mint-500/10 px-3.5 py-1.5 text-xs font-semibold text-mint-300">
              <Monitor className="h-3.5 w-3.5" aria-hidden /> Online available
            </span>
          )}
          {service.offlineAvailable && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white/85">
              <Store className="h-3.5 w-3.5" aria-hidden /> Offline available
            </span>
          )}
        </div>
      </PageHero>

      <div className="section-pad pt-12">
        <div className="container-civic grid gap-10 lg:grid-cols-[1fr_360px]">
          {/* main column */}
          <div className="space-y-10">
            <Reveal>
              <section aria-labelledby="about">
                <h2 id="about" className="flex items-center gap-2.5 text-2xl font-bold text-navy-900">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50 text-primary-600"><FileText className="h-5 w-5" aria-hidden /></span>
                  About the Service
                </h2>
                <p className="mt-4 leading-relaxed text-navy-700 prose-civic">{service.longDescription}</p>
              </section>
            </Reveal>

            {service.eligibilityNote && (
              <Reveal>
                <section aria-labelledby="who">
                  <h2 id="who" className="flex items-center gap-2.5 text-2xl font-bold text-navy-900">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50 text-primary-600"><Users className="h-5 w-5" aria-hidden /></span>
                    Who May Need It
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-navy-700">
                    {service.eligibilityNote}{" "}
                    <span className="text-amber-700 font-medium">Eligibility rules vary by state and scheme — always check the official source below.</span>
                  </p>
                </section>
              </Reveal>
            )}

            {service.documents.length > 0 && (
              <Reveal>
                <section aria-labelledby="documents">
                  <h2 id="documents" className="flex items-center gap-2.5 text-2xl font-bold text-navy-900">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50 text-primary-600"><CheckCircle2 className="h-5 w-5" aria-hidden /></span>
                    Required Documents
                  </h2>
                  <p className="mt-2 text-sm text-navy-500">Typical documents — confirm the exact list with the official source before applying.</p>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {service.documents.map((d) => (
                      <li key={d.label} className="flex items-start gap-2.5 rounded-xl border border-navy-900/8 bg-white p-3.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mint-500" aria-hidden />
                        <span>
                          <span className="block text-sm font-semibold text-navy-900">{d.label}</span>
                          {d.note && <span className="block text-xs text-navy-500">{d.note}</span>}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>
            )}

            {service.process.length > 0 && (
              <Reveal>
                <section aria-labelledby="process">
                  <h2 id="process" className="flex items-center gap-2.5 text-2xl font-bold text-navy-900">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50 text-primary-600"><Building2 className="h-5 w-5" aria-hidden /></span>
                    Process
                  </h2>
                  <div className="mt-6 rounded-2xl border border-navy-900/8 bg-surface p-6 sm:p-8">
                    <Stepper steps={service.process} />
                  </div>
                </section>
              </Reveal>
            )}

            {service.officeTypes.length > 0 && (
              <Reveal>
                <section aria-labelledby="where">
                  <h2 id="where" className="flex items-center gap-2.5 text-2xl font-bold text-navy-900">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50 text-primary-600"><Store className="h-5 w-5" aria-hidden /></span>
                    Where to Get It
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.officeTypes.map((ot) => (
                      <a key={ot} href={`/offices?q=${encodeURIComponent(ot)}`} className="chip !px-4 !py-2 text-sm">
                        <Building2 className="h-3.5 w-3.5" aria-hidden /> {ot}
                      </a>
                    ))}
                  </div>
                  {service.howToApply && (
                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      {service.howToApply.online && (
                        <div className="rounded-2xl border border-mint-200 bg-mint-50/50 p-4">
                          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-mint-700">
                            <Monitor className="h-4 w-4" aria-hidden /> Online
                          </p>
                          <p className="mt-2 text-sm text-navy-700">{service.howToApply.online}</p>
                        </div>
                      )}
                      {service.howToApply.offline && (
                        <div className="rounded-2xl border border-navy-900/8 bg-surface p-4">
                          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-navy-500">
                            <Store className="h-4 w-4" aria-hidden /> Offline
                          </p>
                          <p className="mt-2 text-sm text-navy-700">{service.howToApply.offline}</p>
                        </div>
                      )}
                    </div>
                  )}
                </section>
              </Reveal>
            )}

            <Reveal>
              <section aria-labelledby="offices">
                <h2 id="offices" className="flex items-center gap-2.5 text-2xl font-bold text-navy-900">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50 text-primary-600"><Globe className="h-5 w-5" aria-hidden /></span>
                  Relevant Government Offices
                </h2>
                <div className="mt-6">
                  <NearbyOffices service={service} />
                </div>
              </section>
            </Reveal>
          </div>

          {/* sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-navy-900/8 bg-white p-5 shadow-card">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-navy-900">
                    <ShieldCheck className="h-4 w-4 text-mint-600" aria-hidden /> Official Source
                  </h3>
                  <SaveButton kind="service" id={service.id} label="Save" />
                </div>
                <div className="mt-3">
                  <SourceCard sourceId={service.sourceId} url={service.sourceUrl} label={source?.name} lastVerified={service.lastVerified} />
                </div>
                <p className="mt-3 flex items-center gap-1.5 text-[11px] text-navy-500">
                  <CalendarClock className="h-3.5 w-3.5" aria-hidden />
                  Service record last updated {new Date(service.lastVerified).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <Disclaimer compact />
            </Reveal>
            <Reveal delay={0.2}>
              <ReportForm type="service" targetId={service.id} targetName={service.name} />
            </Reveal>
            {relevantCategories.some(Boolean) && (
              <Reveal delay={0.25}>
                <div className="rounded-2xl border border-navy-900/8 bg-white p-5 shadow-card">
                  <h3 className="text-sm font-bold text-navy-900">Browse office categories</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {relevantCategories.filter(Boolean).map((c) => (
                      <a key={c!.id} href={`/offices?category=${c!.id}`} className="chip">
                        <span aria-hidden>{c!.emoji}</span> {c!.label}
                      </a>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}
          </aside>
        </div>
      </div>
    </>
  );
}
