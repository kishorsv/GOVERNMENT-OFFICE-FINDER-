import { ShieldAlert } from "lucide-react";

export function Disclaimer({ compact = false }: { compact?: boolean }) {
  return (
    <div
      role="note"
      className={`flex items-start gap-3 rounded-xl border border-amber-200/70 bg-amber-50/70 ${
        compact ? "px-4 py-3" : "px-5 py-4"
      }`}
    >
      <ShieldAlert className={`mt-0.5 shrink-0 text-amber-600 ${compact ? "h-4 w-4" : "h-5 w-5"}`} aria-hidden />
      <p className={`text-amber-900/90 ${compact ? "text-xs leading-relaxed" : "text-sm leading-relaxed"}`}>
        <strong className="font-semibold">CivicFind is an independent civic-information platform.</strong> It is not an
        official government website. Government information may change — always verify important details through the
        relevant official government source before visiting or submitting an application.
      </p>
    </div>
  );
}
