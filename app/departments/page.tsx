import type { Metadata } from "next";
import { ArrowUpRight, Building2 } from "lucide-react";
import Link from "next/link";
import { DEPARTMENTS } from "@/data/departments";
import { SERVICES } from "@/data/services";
import { OFFICES } from "@/data/offices";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Government Departments",
  description:
    "Browse Indian government departments — revenue, transport, health, education and more — with their services, offices and official websites."
};

export default function DepartmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Department Directory"
        title="Government Departments"
        description="Understand which department handles which service — then find its offices. Each department links to its official website."
      />
      <section className="section-pad pt-10">
        <div className="container-civic">
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DEPARTMENTS.map((d) => {
              const serviceCount = SERVICES.filter((s) => s.departmentId === d.id).length;
              const officeCount = OFFICES.filter((o) => o.departmentId === d.id).length;
              return (
                <StaggerItem key={d.id}>
                  <Link href={`/departments/${d.slug}`} className="card-civic card-civic-hover group flex h-full flex-col p-6">
                    <div className="flex items-start justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-white transition-transform duration-300 group-hover:scale-105">
                        <Building2 className="h-5 w-5" aria-hidden />
                      </span>
                      <span className="rounded-full bg-navy-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-navy-600">
                        {d.level === "central" ? "Central" : d.state}
                      </span>
                    </div>
                    <h3 className="mt-4 text-[15px] font-bold text-navy-900 group-hover:text-primary-700">{d.name}</h3>
                    <p className="mt-2 flex-1 text-[13px] leading-relaxed text-navy-600 line-clamp-3">{d.description}</p>
                    <div className="mt-4 flex items-center justify-between border-t border-navy-900/6 pt-3.5 text-[11px] font-semibold text-navy-500">
                      <span>{serviceCount} services · {officeCount} offices</span>
                      <span className="inline-flex items-center gap-1 text-primary-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        View <ArrowUpRight className="h-3 w-3" aria-hidden />
                      </span>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>
          <div className="mt-12">
            <SectionHeading
              align="left"
              eyebrow="Note"
              title="About department coverage"
              className="mb-5"
            />
            <p className="max-w-3xl text-sm leading-relaxed text-navy-600">
              Department information on CivicFind is general and linked to official portals. Departments and their
              jurisdictions change — always confirm the current structure through the official department website before
              acting on it.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
