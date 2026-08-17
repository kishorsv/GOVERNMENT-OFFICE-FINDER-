"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Building2,
  Compass,
  Landmark,
  Loader2,
  MapPin,
  Navigation,
  Search,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useGeolocation } from "@/lib/hooks";
import { resolveRequest, type ResolvedRequest } from "@/lib/search";
import { OfficeCard } from "@/components/cards/OfficeCard";
import { Disclaimer } from "@/components/ui/Disclaimer";

const EXAMPLES = [
  "I need to register my vehicle.",
  "Where can I get an income certificate?",
  "I want to apply for a pension.",
  "Which office handles land records?",
  "Find a government hospital near me."
];

export function WhereGoInner() {
  const params = useSearchParams();
  const reduce = useReducedMotion();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [submitted, setSubmitted] = useState(params.get("q") ?? "");
  const [resolved, setResolved] = useState<ResolvedRequest | null>(null);
  const [loading, setLoading] = useState(false);
  const { geo, request } = useGeolocation();
  const userLoc = geo.status === "granted" && geo.lat != null && geo.lng != null ? { lat: geo.lat, lng: geo.lng } : null;

  useEffect(() => {
    if (!submitted.trim()) {
      setResolved(null);
      return;
    }
    setLoading(true);
    const t = setTimeout(() => {
      setResolved(resolveRequest(submitted, userLoc?.lat, userLoc?.lng));
      setLoading(false);
    }, 420);
    return () => clearTimeout(t);
  }, [submitted, userLoc?.lat, userLoc?.lng]);

  const department = resolved?.department;

  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (q.trim()) {
            setSubmitted(q.trim());
            window.history.replaceState(null, "", `?q=${encodeURIComponent(q.trim())}`);
          }
        }}
        className="mx-auto flex max-w-2xl flex-col gap-3 sm:flex-row"
      >
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" aria-hidden />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="e.g. I need to register my vehicle"
            className="input-civic !py-3.5 pl-11 text-[15px]"
            aria-label="Describe what you need"
          />
        </div>
        <button type="submit" className="btn-primary !py-3.5">
          <Compass className="h-4 w-4" aria-hidden /> Find My Office
        </button>
      </form>

      <div className="mx-auto mt-4 flex max-w-2xl flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-navy-400">Try:</span>
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            onClick={() => {
              setQ(ex);
              setSubmitted(ex);
            }}
            className="chip"
          >
            {ex}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-10 max-w-5xl">
        {loading ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-navy-900/8 bg-white py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary-600" aria-hidden />
            <p className="mt-4 text-sm font-semibold text-navy-600">Identifying service, department and nearby offices…</p>
          </div>
        ) : !resolved ? (
          <div className="rounded-3xl border border-dashed border-navy-900/15 bg-white/60 px-6 py-16 text-center">
            <Sparkles className="mx-auto h-10 w-10 text-primary-300" aria-hidden />
            <p className="mt-4 text-sm text-navy-500">
              Describe what you need above — for example “I need to register my vehicle” — and we'll map it to the right
              service, department and nearby offices.
            </p>
          </div>
        ) : (
          <motion.div initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }} className="space-y-6">
            {/* recommendation */}
            <div className="overflow-hidden rounded-3xl border border-primary-200/70 bg-white shadow-card">
              <div className="border-b border-primary-100 bg-gradient-to-r from-primary-50 to-white px-6 py-4">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary-700">
                  <Sparkles className="h-4 w-4" aria-hidden /> Recommended for “{submitted}”
                </p>
              </div>
              <div className="grid gap-4 p-6 sm:grid-cols-3">
                <div className="rounded-2xl border border-navy-900/8 bg-surface p-4">
                  <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-navy-400">
                    <ShieldCheck className="h-3.5 w-3.5 text-mint-600" aria-hidden /> Recommended Service
                  </p>
                  {resolved.service ? (
                    <Link href={`/services/${resolved.service.slug}`} className="mt-2 block">
                      <p className="text-sm font-bold text-navy-900 hover:text-primary-700">{resolved.service.name}</p>
                      <p className="mt-0.5 text-xs text-navy-500">{resolved.service.category}</p>
                    </Link>
                  ) : (
                    <p className="mt-2 text-sm text-navy-600">Not yet mapped</p>
                  )}
                </div>
                <div className="rounded-2xl border border-navy-900/8 bg-surface p-4">
                  <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-navy-400">
                    <Landmark className="h-3.5 w-3.5 text-primary-600" aria-hidden /> Department
                  </p>
                  <p className="mt-2 text-sm font-bold text-navy-900">{department?.name ?? "—"}</p>
                  {department?.website && (
                    <a href={department.website} target="_blank" rel="noopener noreferrer" className="mt-0.5 block text-xs text-primary-600 hover:underline">
                      Official website
                    </a>
                  )}
                </div>
                <div className="rounded-2xl border border-navy-900/8 bg-surface p-4">
                  <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-navy-400">
                    <Building2 className="h-3.5 w-3.5 text-amber-600" aria-hidden /> Likely Office
                  </p>
                  <p className="mt-2 text-sm font-bold text-navy-900">{resolved.likelyOfficeType ?? "Varies by case"}</p>
                  {resolved.service && (
                    <a href={`/offices?q=${encodeURIComponent(resolved.likelyOfficeType ?? resolved.service.name)}`} className="mt-0.5 block text-xs text-primary-600 hover:underline">
                      Browse these offices
                    </a>
                  )}
                </div>
              </div>
              <div className="border-t border-navy-900/6 px-6 py-4">
                <p className="text-xs leading-relaxed text-navy-600">{resolved.explanation}</p>
              </div>
            </div>

            {/* nearby offices */}
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="flex items-center gap-2 text-xl font-bold text-navy-900">
                  <MapPin className="h-5 w-5 text-primary-600" aria-hidden /> Nearby Offices
                </h2>
                {userLoc ? (
                  <span className="rounded-full bg-mint-50 px-3 py-1.5 text-xs font-bold text-mint-700">Sorted by distance from you</span>
                ) : (
                  <button onClick={request} className="btn-secondary !py-2 text-xs">
                    <Navigation className="h-4 w-4" aria-hidden /> Use My Location
                  </button>
                )}
              </div>
              {resolved.offices.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {resolved.offices.map((r, i) => (
                    <OfficeCard key={r.item.id} office={r.item} distanceKm={r.distanceKm} index={i} />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-navy-900/15 bg-white/60 px-6 py-10 text-center text-sm text-navy-500">
                  No offices matched in the current dataset for this request. Try a broader query.
                </div>
              )}
            </div>

            <div className="max-w-2xl">
              <Disclaimer />
            </div>
          </motion.div>
        )}
      </div>
    </>
  );
}
