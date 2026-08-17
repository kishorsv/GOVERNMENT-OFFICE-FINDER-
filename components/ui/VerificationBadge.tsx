import { BadgeCheck, Clock3, CircleDashed } from "lucide-react";
import type { VerificationStatus } from "@/data/types";

const CONFIG: Record<VerificationStatus, { label: string; cls: string; dot: string; Icon: typeof BadgeCheck; hint: string }> = {
  verified: {
    label: "Verified",
    cls: "border-mint-200 bg-mint-50 text-mint-700",
    dot: "bg-mint-500",
    Icon: BadgeCheck,
    hint: "This record is checked against an official source."
  },
  needs_review: {
    label: "Needs Review",
    cls: "border-amber-200 bg-amber-50 text-amber-700",
    dot: "bg-amber-500",
    Icon: Clock3,
    hint: "This record exists but hasn't been re-verified recently."
  },
  unverified: {
    label: "Unverified",
    cls: "border-navy-900/10 bg-navy-50 text-navy-600",
    dot: "bg-navy-400",
    Icon: CircleDashed,
    hint: "This record hasn't been verified against an official source."
  }
};

export function VerificationBadge({ status, showLabel = true, size = "sm" }: { status: VerificationStatus; showLabel?: boolean; size?: "sm" | "md" }) {
  const cfg = CONFIG[status];
  const Icon = cfg.Icon;
  return (
    <span
      title={cfg.hint}
      className={`inline-flex items-center gap-1.5 rounded-full border font-semibold ${cfg.cls} ${
        size === "sm" ? "px-2.5 py-0.5 text-[11px]" : "px-3 py-1 text-xs"
      }`}
    >
      <Icon className={size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"} aria-hidden />
      {showLabel && cfg.label}
    </span>
  );
}

export function VerificationDot({ status }: { status: VerificationStatus }) {
  const cfg = CONFIG[status];
  return <span className={`verification-dot ${cfg.dot}`} title={cfg.hint} aria-label={cfg.label} />;
}
