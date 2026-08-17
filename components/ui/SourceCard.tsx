import { ExternalLink, ShieldCheck, CalendarClock } from "lucide-react";
import { getSource } from "@/data/sources";

export function SourceCard({
  sourceId,
  url,
  label,
  lastVerified
}: {
  sourceId: string;
  url: string;
  label?: string;
  lastVerified?: string;
}) {
  const src = getSource(sourceId);
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-start gap-4 rounded-2xl border border-mint-200 bg-mint-50/60 p-4 transition-all duration-300 hover:border-mint-300 hover:bg-mint-50"
    >
      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint-600 text-white shadow-glow-mint">
        <ShieldCheck className="h-5 w-5" aria-hidden />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-mint-700">Official Source</p>
        <p className="mt-0.5 truncate text-sm font-bold text-navy-900 group-hover:text-mint-700">{label ?? src?.name ?? "Official source"}</p>
        <p className="mt-0.5 flex items-center gap-1.5 text-xs text-navy-500">
          <CalendarClock className="h-3.5 w-3.5" aria-hidden />
          Last verified: {lastVerified ? new Date(lastVerified).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "—"}
        </p>
      </div>
      <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-mint-600 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
    </a>
  );
}

export function SourceInline({ url, label }: { url: string; label: string }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-mint-700 underline decoration-mint-300 underline-offset-2 hover:text-mint-800">
      {label} <ExternalLink className="h-3 w-3" aria-hidden />
    </a>
  );
}
