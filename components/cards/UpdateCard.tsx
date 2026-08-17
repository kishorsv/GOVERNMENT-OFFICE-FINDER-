import { ArrowUpRight, CalendarDays, ExternalLink, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { getDepartment } from "@/data/departments";
import type { GovernmentUpdate, UpdateCategory } from "@/data/types";

const CATEGORY_STYLE: Record<UpdateCategory, { label: string; cls: string }> = {
  service: { label: "Service Update", cls: "bg-mint-50 text-mint-700 border-mint-200" },
  office: { label: "Office Change", cls: "bg-primary-50 text-primary-700 border-primary-200" },
  notice: { label: "Public Notice", cls: "bg-amber-50 text-amber-700 border-amber-200" },
  deadline: { label: "Deadline", cls: "bg-red-50 text-red-700 border-red-200" },
  announcement: { label: "Announcement", cls: "bg-navy-50 text-navy-700 border-navy-200" }
};

export function UpdateCard({ update }: { update: GovernmentUpdate }) {
  const dept = getDepartment(update.departmentId);
  const style = CATEGORY_STYLE[update.category];
  return (
    <article className={`card-civic card-civic-hover flex h-full flex-col p-5 ${update.important ? "border-primary-200" : ""}`}>
      <div className="flex items-center justify-between gap-3">
        <span className={`rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${style.cls}`}>{style.label}</span>
        <span className="flex items-center gap-1 text-[11px] text-navy-500">
          <CalendarDays className="h-3.5 w-3.5" aria-hidden />
          {new Date(update.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
        </span>
      </div>
      <h3 className="mt-3 text-[15px] font-bold leading-snug text-navy-900">{update.title}</h3>
      <p className="mt-2 flex-1 text-[13px] leading-relaxed text-navy-600 line-clamp-3">{update.summary}</p>
      <div className="mt-4 flex items-center justify-between border-t border-navy-900/6 pt-3.5">
        <span className="text-[11px] font-semibold text-navy-500">{dept?.name ?? "Government"}</span>
        <a
          href={update.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11px] font-bold text-mint-700 hover:text-mint-800"
        >
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden /> Source <ExternalLink className="h-3 w-3" aria-hidden />
        </a>
      </div>
      <p className="mt-2 text-[10px] text-navy-400">Last verified {new Date(update.lastVerified).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>
    </article>
  );
}

export function UpdateCardLink({ update }: { update: GovernmentUpdate }) {
  return (
    <Link href={`/updates#${update.slug}`} className="group block">
      <UpdateCard update={update} />
    </Link>
  );
}
