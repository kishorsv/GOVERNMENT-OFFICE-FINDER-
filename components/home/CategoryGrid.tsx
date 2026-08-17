import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { OFFICE_CATEGORIES, SERVICE_CATEGORIES } from "@/data/types";
import { SectionHeading } from "../ui/SectionHeading";
import { Stagger, StaggerItem } from "../ui/Reveal";

export function CategoryGrid() {
  return (
    <section className="section-pad bg-white" aria-labelledby="categories">
      <div className="container-civic">
        <SectionHeading
          eyebrow="Explore by Category"
          title="Every government office, organised"
          description="From district offices to RTOs, police stations to primary health centres — browse by category and jump straight to the right type of office."
        />
        <Stagger className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4" gap={0.04}>
          {OFFICE_CATEGORIES.map((cat) => (
            <StaggerItem key={cat.id}>
              <Link
                href={`/offices?category=${cat.id}`}
                className="group flex h-full flex-col rounded-2xl border border-navy-900/8 bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:bg-white hover:shadow-card-hover"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-xl shadow-card transition-transform duration-300 group-hover:scale-110" aria-hidden>
                  {cat.emoji}
                </span>
                <h3 className="mt-3.5 text-sm font-bold text-navy-900 group-hover:text-primary-700">{cat.label}</h3>
                <p className="mt-1 text-xs leading-relaxed text-navy-500 line-clamp-2">{cat.blurb}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-primary-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  Browse <ArrowUpRight className="h-3 w-3" aria-hidden />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
        <div className="mt-10">
          <SectionHeading
            align="left"
            eyebrow="Service Categories"
            title="Services by category"
            className="mb-6 !mt-0"
          />
          <Stagger className="flex flex-wrap gap-2" gap={0.03}>
            {SERVICE_CATEGORIES.map((c) => (
              <StaggerItem key={c.id}>
                <Link href={`/services?category=${encodeURIComponent(c.id)}`} className="chip !px-4 !py-2 text-sm">
                  <span aria-hidden>{c.emoji}</span> {c.id}
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
