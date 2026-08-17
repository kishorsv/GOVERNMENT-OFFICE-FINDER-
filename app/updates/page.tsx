import type { Metadata } from "next";
import { CalendarDays, Filter } from "lucide-react";
import { UPDATES } from "@/data/updates";
import { getDepartment } from "@/data/departments";
import { PageHero } from "@/components/layout/PageHero";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { UpdateCard } from "@/components/cards/UpdateCard";
import { Disclaimer } from "@/components/ui/Disclaimer";

export const metadata: Metadata = {
  title: "Government Updates",
  description:
    "Service updates, office changes, public notices, deadlines and announcements — each linked to its official source with a last-verified date."
};

const CATEGORIES = [
  { id: "service", label: "Service Updates" },
  { id: "office", label: "Office Changes" },
  { id: "notice", label: "Public Notices" },
  { id: "deadline", label: "Deadlines" },
  { id: "announcement", label: "Announcements" }
] as const;

export default function UpdatesPage({ searchParams }: { searchParams: { category?: string } }) {
  const active = searchParams.category;
  const filtered = UPDATES.filter((u) => !active || u.category === active).sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <PageHero
        eyebrow="Government Updates"
        title="Stay current with official changes"
        description="Service updates, office changes, public notices and deadlines. Every item shows the announcement date, department, official source and last-verified date."
      />
      <section className="section-pad pt-10">
        <div className="container-civic">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-navy-400">
              <Filter className="h-3.5 w-3.5" aria-hidden /> Filter
            </span>
            <a href="/updates" className={`chip ${!active ? "chip-active" : ""}`}>All</a>
            {CATEGORIES.map((c) => (
              <a key={c.id} href={`/updates?category=${c.id}`} className={`chip ${active === c.id ? "chip-active" : ""}`}>
                {c.label}
              </a>
            ))}
          </div>

          <Stagger className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((u) => (
              <StaggerItem key={u.id}>
                <div id={u.slug}>
                  <UpdateCard update={u} />
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          {filtered.length === 0 && (
            <p className="mt-10 flex items-center justify-center gap-2 rounded-2xl border border-dashed border-navy-900/15 py-12 text-sm text-navy-500">
              <CalendarDays className="h-4 w-4" aria-hidden /> No updates in this category right now.
            </p>
          )}

          <div className="mt-12 max-w-2xl space-y-4">
            <p className="text-sm text-navy-600">
              Update feed compiled from official government portals. Each item links to its source — details such as
              deadlines and office changes can be revised by the issuing department; always confirm on the official
              source. Departments: {Array.from(new Set(filtered.map((u) => getDepartment(u.departmentId)?.name).filter(Boolean))).slice(0, 4).join(", ")}.
            </p>
            <Disclaimer />
          </div>
        </div>
      </section>
    </>
  );
}
