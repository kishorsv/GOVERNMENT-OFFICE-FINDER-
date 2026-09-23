"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Clock, MapPin, Navigation } from "lucide-react";
import Link from "next/link";
import { getService } from "@/data/services";
import { OFFICE_CATEGORIES, type Office } from "@/data/types";
import { formatDistance } from "@/lib/geo";
import { VerificationBadge } from "../ui/VerificationBadge";
import { useToast } from "../ui/Toast";

const categoryEmoji = (cat: Office["category"]) => OFFICE_CATEGORIES.find((c) => c.id === cat)?.emoji ?? "🏛️";

export function OfficeCard({
  office,
  distanceKm,
  index = 0,
  compact = false,
  onSave
}: {
  office: Office;
  distanceKm?: number;
  index?: number;
  compact?: boolean;
  onSave?: (o: Office) => void;
}) {
  const reduce = useReducedMotion();
  const { toast } = useToast();
  const services = office.services.map(getService).filter(Boolean).slice(0, 3);

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3), ease: [0.16, 1, 0.3, 1] }}
      className={`card-civic card-civic-hover group ${compact ? "p-4" : "p-5"}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className={`flex shrink-0 items-center justify-center rounded-xl bg-primary-50 text-xl ${compact ? "h-9 w-9" : "h-11 w-11"}`} aria-hidden>
            {categoryEmoji(office.category)}
          </span>
          <div className="min-w-0">
            <Link href={`/offices/${office.slug}`} className="block">
              <h3 className={`font-bold text-navy-900 transition-colors group-hover:text-primary-700 ${compact ? "text-sm" : "text-[15px]"}`}>
                {office.name}
              </h3>
            </Link>
            <p className="mt-0.5 text-xs font-medium text-navy-500">
              {office.officeType} · {office.district}
              {distanceKm != null && <span className="ml-1 rounded-full bg-navy-50 px-1.5 py-0.5 text-[10px] font-bold text-navy-600">{formatDistance(distanceKm)} away</span>}
            </p>
          </div>
        </div>
        <VerificationBadge status={office.verification.status} />
      </div>

      <p className={`mt-3 flex items-start gap-1.5 text-navy-600 ${compact ? "text-xs" : "text-[13px]"}`}>
        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-navy-400" aria-hidden />
        <span className="line-clamp-2">{office.address}</span>
      </p>

      {services.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {services.map((s) => (
            <Link
              key={s!.id}
              href={`/services/${s!.slug}`}
              className="rounded-full bg-primary-50 px-2.5 py-1 text-[11px] font-semibold text-primary-700 transition-colors hover:bg-primary-100"
            >
              {s!.name}
            </Link>
          ))}
        </div>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-navy-500">
        {office.workingHours && (
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-navy-400" aria-hidden /> {office.workingHours.days} · {office.workingHours.hours}
          </span>
        )}
        {office.accessibility.wheelchairAccess === true && (
          <span className="inline-flex items-center gap-1 rounded-md bg-sky-50 px-2 py-0.5 text-[10px] font-bold text-sky-700">
            ♿ Wheelchair Access
          </span>
        )}
      </div>

      <div className={`mt-4 flex items-center gap-2 ${compact ? "" : ""}`}>
        <Link href={`/offices/${office.slug}`} className="btn-primary flex-1 !px-3 !py-2 text-xs">
          View Office <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${office.lat},${office.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary !px-3 !py-2 text-xs"
          aria-label={`Get directions to ${office.name}`}
        >
          <Navigation className="h-3.5 w-3.5" aria-hidden /> Directions
        </a>
        {onSave && (
          <button
            onClick={() => onSave(office)}
            className="btn-ghost !px-2.5 !py-2 text-xs"
            aria-label={`Save ${office.name}`}
          >
            Save
          </button>
        )}
      </div>
    </motion.article>
  );
}

export function OfficeCardSkeletonRow() {
  return (
    <div className="card-civic p-5">
      <div className="flex items-start gap-3">
        <div className="skeleton h-11 w-11 rounded-xl" />
        <div className="flex-1 space-y-2">
          <div className="skeleton h-4 w-2/3" />
          <div className="skeleton h-3 w-1/2" />
        </div>
      </div>
      <div className="mt-3 skeleton h-3 w-full" />
      <div className="mt-4 flex gap-2">
        <div className="skeleton h-9 w-28 rounded-xl" />
        <div className="skeleton h-9 w-24 rounded-xl" />
      </div>
    </div>
  );
}

export function useSaveOffice() {
  const { toast } = useToast();
  return (o: Office) => {
    void o;
    toast("info", "Sign in to save offices to My CivicFind.");
  };
}
