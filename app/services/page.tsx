import type { Metadata } from "next";
import { Search } from "lucide-react";
import Link from "next/link";
import { SERVICES } from "@/data/services";
import { SERVICE_CATEGORIES } from "@/data/types";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Explore Government Services",
  description:
    "Browse Indian government services by category — certificates, identity, transport, healthcare, welfare and more. Every service shows the department, required documents, office types and official source."
};

export default function ServicesPage({
  searchParams
}: {
  searchParams: { category?: string };
}) {
  const activeCategory = searchParams.category;

  return (
    <>
      <PageHero
        eyebrow="Service Directory"
        title="Explore Government Services"
        description="Search or browse services by category. Each card shows the department, online/offline availability, typical documents and the official source — with a last-verified date."
      />
      <section className="section-pad pt-10">
        <div className="container-civic">
          {/* category filter */}
          <div className="flex flex-wrap gap-2">
            <Link href="/services" className={`chip ${!activeCategory ? "chip-active" : ""}`}>
              All Services
            </Link>
            {SERVICE_CATEGORIES.map((c) => (
              <Link
                key={c.id}
                href={`/services?category=${encodeURIComponent(c.id)}`}
                className={`chip ${activeCategory === c.id ? "chip-active" : ""}`}
              >
                <span aria-hidden>{c.emoji}</span> {c.id}
              </Link>
            ))}
          </div>

          {activeCategory && (
            <p className="mt-6 text-sm text-navy-600">
              Showing <strong className="font-bold text-navy-900">{SERVICES.filter((s) => s.category === activeCategory).length}</strong> services in{" "}
              <strong className="font-bold text-navy-900">{activeCategory}</strong>.
            </p>
          )}

          <Stagger className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" gap={0.05}>
            {SERVICES.filter((s) => !activeCategory || s.category === activeCategory).map((s, i) => (
              <StaggerItem key={s.id}>
                <ServiceCard service={s} index={i} />
              </StaggerItem>
            ))}
          </Stagger>

          {SERVICES.filter((s) => !activeCategory || s.category === activeCategory).length === 0 && (
            <div className="mt-10 flex flex-col items-center rounded-2xl border border-dashed border-navy-900/15 py-16 text-center">
              <Search className="h-10 w-10 text-navy-300" aria-hidden />
              <p className="mt-3 font-semibold text-navy-800">No services in this category yet.</p>
              <Link href="/services" className="btn-secondary mt-4">View all services</Link>
            </div>
          )}

          <div className="mt-12 max-w-3xl">
            <SectionHeading
              align="left"
              eyebrow="Important"
              title="How to use this directory"
              className="mb-6"
            />
            <Disclaimer />
          </div>
        </div>
      </section>
    </>
  );
}
