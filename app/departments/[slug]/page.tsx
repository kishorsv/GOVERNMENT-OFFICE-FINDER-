import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Building2, ExternalLink, Landmark } from "lucide-react";
import { DEPARTMENTS, getDepartment } from "@/data/departments";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { OFFICES } from "@/data/offices";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { OfficeCard } from "@/components/cards/OfficeCard";
import { Disclaimer } from "@/components/ui/Disclaimer";

export function generateStaticParams() {
  return DEPARTMENTS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const dept = getDepartment(params.slug);
  if (!dept) return {};
  return {
    title: `${dept.name} — Department`,
    description: dept.description.slice(0, 160)
  };
}

export default function DepartmentDetailPage({ params }: { params: { slug: string } }) {
  const dept = getDepartment(params.slug);
  if (!dept) notFound();

  const services = SERVICES.filter((s) => s.departmentId === dept.id);
  const offices = OFFICES.filter((o) => o.departmentId === dept.id);

  return (
    <>
      <PageHero
        eyebrow={`${dept.level === "central" ? "Central Government" : `State Government · ${dept.state}`}`}
        title={dept.name}
        description={dept.description}
      >
        {dept.website && (
          <a href={dept.website} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-bold text-white backdrop-blur transition-colors hover:bg-white/10">
            Official website <ExternalLink className="h-3.5 w-3.5" aria-hidden />
          </a>
        )}
      </PageHero>

      <div className="section-pad pt-12">
        <div className="container-civic space-y-12">
          <Reveal>
            <section aria-labelledby="services">
              <h2 id="services" className="flex items-center gap-2.5 text-2xl font-bold text-navy-900">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50 text-primary-600"><Landmark className="h-5 w-5" aria-hidden /></span>
                Services ({services.length})
              </h2>
              {services.length > 0 ? (
                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {services.map((s) => (
                    <ServiceCard key={s.id} service={s} />
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm text-navy-500">No services mapped to this department in the current dataset yet.</p>
              )}
            </section>
          </Reveal>

          <Reveal>
            <section aria-labelledby="offices">
              <h2 id="offices" className="flex items-center gap-2.5 text-2xl font-bold text-navy-900">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50 text-primary-600"><Building2 className="h-5 w-5" aria-hidden /></span>
                Offices ({offices.length})
              </h2>
              {offices.length > 0 ? (
                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {offices.map((o, i) => (
                    <OfficeCard key={o.id} office={o} index={i} />
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm text-navy-500">No offices mapped to this department in the current dataset yet.</p>
              )}
            </section>
          </Reveal>

          <Reveal>
            <div className="max-w-2xl">
              <Disclaimer />
            </div>
          </Reveal>
        </div>
      </div>
    </>
  );
}
