import { ExternalLink } from "lucide-react";
import { SOURCES } from "@/data/sources";

export const dynamic = "force-dynamic";

export default function AdminSourcesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-navy-900">Source Management</h1>
        <p className="mt-1 text-sm text-navy-500">
          {SOURCES.length} official sources. Records may only be marked “verified” when they link to one of these or an
          equivalent authoritative source.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SOURCES.map((s) => (
          <div key={s.id} className="card-civic p-5">
            <p className="text-[10px] font-bold uppercase tracking-widest text-navy-400">{s.type}</p>
            <p className="mt-1.5 font-bold text-navy-900">{s.name}</p>
            <p className="mt-0.5 text-xs text-navy-500">{s.organization}</p>
            {s.note && <p className="mt-2 text-[11px] leading-relaxed text-navy-500">{s.note}</p>}
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-primary-700 hover:underline">
              {s.url.replace(/^https?:\/\//, "")} <ExternalLink className="h-3 w-3" aria-hidden />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
