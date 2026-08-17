import { ArrowRight, Globe, Landmark, Monitor, Store } from "lucide-react";
import Link from "next/link";
import { getDepartment } from "@/data/departments";
import type { Service } from "@/data/types";

export function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  const dept = getDepartment(service.departmentId);
  return (
    <Link
      href={`/services/${service.slug}`}
      className="card-civic card-civic-hover group flex h-full flex-col p-5"
      style={{ animationDelay: `${Math.min(index * 60, 400)}ms` }}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-lg" aria-hidden>
          {serviceEmoji(service)}
        </span>
        <span className="rounded-full bg-navy-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-navy-600">
          {service.category}
        </span>
      </div>
      <h3 className="mt-3.5 text-[15px] font-bold text-navy-900 group-hover:text-primary-700">{service.name}</h3>
      <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-navy-600 line-clamp-2">{service.shortDescription}</p>
      <div className="mt-4 flex items-center justify-between border-t border-navy-900/6 pt-3.5">
        <span className="flex items-center gap-1.5 text-[11px] font-medium text-navy-500">
          <Landmark className="h-3.5 w-3.5 text-navy-400" aria-hidden /> {dept?.shortName ?? dept?.name ?? "Department"}
        </span>
        <span className="flex items-center gap-2 text-[11px] font-medium text-navy-500">
          {service.onlineAvailable && <span className="flex items-center gap-1 text-mint-600"><Monitor className="h-3.5 w-3.5" aria-hidden /> Online</span>}
          {service.offlineAvailable && <span className="flex items-center gap-1 text-navy-500"><Store className="h-3.5 w-3.5" aria-hidden /> Offline</span>}
        </span>
      </div>
      <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-primary-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        View details <ArrowRight className="h-3.5 w-3.5" aria-hidden />
      </div>
    </Link>
  );
}

const EMOJI: Record<string, string> = {
  Certificates: "📜",
  Identity: "🪪",
  Transport: "🚌",
  Education: "🎓",
  Healthcare: "🏥",
  Employment: "💼",
  Agriculture: "🌾",
  Housing: "🏠",
  Welfare: "👩‍👧",
  Revenue: "🧾",
  Land: "🗺️",
  Business: "🏢",
  "Social Security": "🛡️",
  "Public Safety": "🚨"
};

export function serviceEmoji(s: Service): string {
  return EMOJI[s.category] ?? "📄";
}
