import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Accessibility,
  Building2,
  CalendarClock,
  Clock,
  FileText,
  Globe,
  Mail,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
  Store
} from "lucide-react";
import { OFFICES, getOfficeBySlug } from "@/data/offices";
import { getService } from "@/data/services";
import { getDepartment } from "@/data/departments";
import { getSource } from "@/data/sources";
import { OFFICE_CATEGORIES } from "@/data/types";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { VerificationBadge } from "@/components/ui/VerificationBadge";
import { SourceCard } from "@/components/ui/SourceCard";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { ReportForm } from "@/components/report/ReportForm";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { SaveButton } from "@/components/dashboard/SaveButton";
import { OfficeDetailMapGate } from "@/components/map/OfficeDetailMapGate";
import { OfficeDigitalTwin } from "@/components/offices/OfficeDigitalTwin";


export function generateStaticParams() {
  return OFFICES.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const office = getOfficeBySlug(params.slug);
  if (!office) return {};
  return {
    title: `${office.name} — Government Office`,
    description: `${office.officeType} in ${office.city}, ${office.district}. ${office.description.slice(0, 140)}`,
    openGraph: { title: `${office.name} · CivicFind`, description: office.description.slice(0, 160) }
  };
}

const CATEGORY_EMOJI: Record<string, string> = Object.fromEntries(OFFICE_CATEGORIES.map((c) => [c.id, c.emoji]));

export default function OfficeDetailPage({ params }: { params: { slug: string } }) {
  const office = getOfficeBySlug(params.slug);
  if (!office) notFound();

  const dept = getDepartment(office.departmentId);
  const source = office.verification.sourceId ? getSource(office.verification.sourceId) : undefined;
  const services = office.services.map(getService).filter(Boolean);
  const cat = OFFICE_CATEGORIES.find((c) => c.id === office.category);
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${office.lat},${office.lng}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "GovernmentOffice",
    name: office.name,
    address: {
      "@type": "PostalAddress",
      streetAddress: office.address,
      addressLocality: office.city,
      addressRegion: office.state,
      postalCode: office.pinCode,
      addressCountry: "IN"
    },
    geo: { "@type": "GeoCoordinates", latitude: office.lat, longitude: office.lng },
    url: office.website ?? undefined,
    telephone: office.phone ?? undefined
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow={`${cat?.emoji ?? "🏛️"} ${office.officeType}`}
        title={office.name}
        description={office.description}
      >
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <VerificationBadge status={office.verification.status} size="md" showLabel={false} />
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white/85">
            <MapPin className="h-3.5 w-3.5 text-primary-300" aria-hidden /> {office.city}, {office.district}, {office.state}
          </span>
          {dept && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white/85">
              <Building2 className="h-3.5 w-3.5 text-mint-300" aria-hidden /> {dept.name}
            </span>
          )}
        </div>
      </PageHero>

      <div className="section-pad pt-12">
        <div className="container-civic grid gap-8 lg:grid-cols-[1fr_380px]">
          {/* main */}
          <div className="space-y-8">
            <Reveal>
              <OfficeDigitalTwin office={office} />
            </Reveal>

            <Reveal>
              <section aria-labelledby="overview" className="card-civic p-6 sm:p-7">
                <h2 id="overview" className="flex items-center gap-2.5 text-xl font-bold text-navy-900">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50 text-primary-600"><Globe className="h-4 w-4" aria-hidden /></span>
                  Overview
                </h2>
                <p className="mt-3 leading-relaxed text-navy-700">{office.description}</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-surface p-3.5">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-navy-400">Category</p>
                    <p className="mt-1 text-sm font-semibold text-navy-800">{cat?.emoji} {cat?.label}</p>
                  </div>
                  <div className="rounded-xl bg-surface p-3.5">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-navy-400">Office Type</p>
                    <p className="mt-1 text-sm font-semibold text-navy-800">{office.officeType}</p>
                  </div>
                </div>
              </section>
            </Reveal>

            <Reveal>
              <section aria-labelledby="location" className="card-civic p-6 sm:p-7">
                <h2 id="location" className="flex items-center gap-2.5 text-xl font-bold text-navy-900">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50 text-primary-600"><MapPin className="h-4 w-4" aria-hidden /></span>
                  Location
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-navy-700">
                  {office.address}, {office.city} — {office.district}, {office.state} {office.pinCode}
                </p>
                <div className="mt-4 overflow-hidden rounded-2xl border border-navy-900/8">
                  <OfficeDetailMapGate office={office} />
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    <Navigation className="h-4 w-4" aria-hidden /> Get Directions
                  </a>
                  <a href={`/offices?q=${encodeURIComponent(office.district)}`} className="btn-secondary">
                    Other offices in {office.district}
                  </a>
                </div>
              </section>
            </Reveal>

            {services.length > 0 && (
              <Reveal>
                <section aria-labelledby="services" className="card-civic p-6 sm:p-7">
                  <h2 id="services" className="flex items-center gap-2.5 text-xl font-bold text-navy-900">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50 text-primary-600"><Store className="h-4 w-4" aria-hidden /></span>
                    Services Available
                  </h2>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {services.map((s) => (
                      <ServiceCard key={s!.id} service={s!} />
                    ))}
                  </div>
                </section>
              </Reveal>
            )}

            <Reveal>
              <section aria-labelledby="access" className="card-civic p-6 sm:p-7">
                <h2 id="access" className="flex items-center gap-2.5 text-xl font-bold text-navy-900">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50 text-primary-600"><Accessibility className="h-4 w-4" aria-hidden /></span>
                  Accessibility
                </h2>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {(
                    [
                      ["Wheelchair access", office.accessibility.wheelchairAccess],
                      ["Accessible entrance", office.accessibility.accessibleEntrance],
                      ["Parking", office.accessibility.parking],
                      ["Restroom", office.accessibility.restroom],
                      ["Assistance desk", office.accessibility.assistanceDesk]
                    ] as [string, boolean | null][]
                  ).map(([label, val]) => (
                    <div key={label} className="rounded-xl border border-navy-900/8 bg-surface p-3.5 text-center">
                      <p className={`text-lg font-bold ${val === true ? "text-mint-600" : val === false ? "text-red-500" : "text-navy-300"}`}>
                        {val === true ? "✓" : val === false ? "✕" : "—"}
                      </p>
                      <p className="mt-1 text-[11px] font-semibold text-navy-600">{label}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-navy-500">
                  Accessibility details are only shown when verified. Currently this record has no published accessibility
                  verification — confirm with the office or its official source.
                </p>
              </section>
            </Reveal>
          </div>

          {/* sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={0.05}>
              <div className="card-civic p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-bold text-navy-900">Save this office</h3>
                  <SaveButton kind="office" id={office.id} label="Save" />
                </div>
                <div className="mt-3">
                  <h3 className="text-sm font-bold text-navy-900">Contact</h3>
                </div>
                <div className="mt-3 space-y-3">
                  {office.phone ? (
                    <p className="flex items-center gap-2.5 text-sm text-navy-700"><Phone className="h-4 w-4 text-mint-600" aria-hidden /> {office.phone}</p>
                  ) : (
                    <p className="flex items-start gap-2.5 text-xs leading-relaxed text-navy-500">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-navy-400" aria-hidden />
                      <span>Phone not published for this record — confirm via the official source below.</span>
                    </p>
                  )}
                  {office.email ? (
                    <p className="flex items-center gap-2.5 text-sm text-navy-700"><Mail className="h-4 w-4 text-mint-600" aria-hidden /> {office.email}</p>
                  ) : (
                    <p className="flex items-start gap-2.5 text-xs leading-relaxed text-navy-500">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-navy-400" aria-hidden />
                      <span>Email not published for this record.</span>
                    </p>
                  )}
                  {office.website && (
                    <a href={office.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-sm font-semibold text-primary-700 hover:underline">
                      <Globe className="h-4 w-4 text-primary-600" aria-hidden /> {office.website.replace(/^https?:\/\//, "")}
                    </a>
                  )}
                </div>
                {office.workingHours && (
                  <div className="mt-4 border-t border-navy-900/8 pt-4">
                    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-navy-500">
                      <Clock className="h-4 w-4" aria-hidden /> Working Hours
                    </p>
                    <p className="mt-2 text-sm font-semibold text-navy-800">{office.workingHours.days}</p>
                    <p className="text-sm text-navy-600">{office.workingHours.hours}</p>
                    {office.workingHours.note && <p className="mt-1 text-xs text-navy-500">{office.workingHours.note}</p>}
                  </div>
                )}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="card-civic p-5">
                <h3 className="flex items-center gap-2 text-sm font-bold text-navy-900">
                  <ShieldCheck className="h-4 w-4 text-mint-600" aria-hidden /> Verification
                </h3>
                <div className="mt-3 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-navy-500">Status</span>
                    <VerificationBadge status={office.verification.status} />
                  </div>
                  {office.verification.lastVerified && (
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-navy-500">Last verified</span>
                      <span className="font-semibold text-navy-800">
                        {new Date(office.verification.lastVerified).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-navy-500">Last updated</span>
                    <span className="font-semibold text-navy-800">
                      {new Date(office.verification.lastUpdated).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    </span>
                  </div>
                </div>
                {office.verification.sourceId && (
                  <div className="mt-4">
                    <SourceCard
                      sourceId={office.verification.sourceId}
                      url={office.verification.sourceUrl ?? source?.url ?? "https://www.india.gov.in"}
                      label={source?.name}
                      lastVerified={office.verification.lastVerified}
                    />
                  </div>
                )}
                <p className="mt-3 flex items-center gap-1.5 text-[11px] text-navy-500">
                  <CalendarClock className="h-3.5 w-3.5" aria-hidden /> {dept?.name ?? "Department"}: {dept?.website ?? "verify via official source"}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <Disclaimer compact />
            </Reveal>
            <Reveal delay={0.2}>
              <ReportForm type="office" targetId={office.id} targetName={office.name} />
            </Reveal>
            {office.services.length > 0 && (
              <Reveal delay={0.25}>
                <div className="card-civic p-5">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-navy-900">
                    <FileText className="h-4 w-4 text-primary-600" aria-hidden /> Documents & preparation
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-navy-600">
                    Document requirements depend on the specific service. Open a service below to see typical documents
                    and the official source:
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {services.slice(0, 4).map((s) => (
                      <a key={s!.id} href={`/services/${s!.slug}`} className="chip">{s!.name}</a>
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
