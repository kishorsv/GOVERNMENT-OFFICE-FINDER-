"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Filter, List, Loader2, LocateFixed, Map as MapIcon, Search, SlidersHorizontal, Sparkles, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DISTRICTS, STATES } from "@/data/offices";
import { OFFICE_CATEGORIES, type Office } from "@/data/types";
import { useDebouncedValue, useGeolocation } from "@/lib/hooks";
import { matchLocation, pinToLocation } from "@/lib/geo";
import { searchOffices, zeroResultSuggestions, matchService, type Ranked } from "@/lib/search";
import { OfficeCard, OfficeCardSkeletonRow } from "../cards/OfficeCard";
import { BottomSheet } from "../ui/Modal";
import { VerificationBadge } from "../ui/VerificationBadge";
import { EmptyState } from "../ui/States";

const OfficeMap = dynamic(() => import("../map/OfficeMapClient").then((m) => m.OfficeMapClient), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-navy-100">
      <Loader2 className="h-8 w-8 animate-spin text-primary-600" aria-hidden />
    </div>
  )
});

const DEFAULT_CENTER: [number, number] = [12.9716, 77.5946];

interface FindOfficesProps {
  initialQ?: string;
  initialCategory?: string;
  nearby?: boolean;
}

export function FindOfficesClient({ initialQ = "", initialCategory = "", nearby = false }: FindOfficesProps) {
  const reduce = useReducedMotion();
  const [q, setQ] = useState(initialQ);
  const debouncedQ = useDebouncedValue(q, 250);
  const [category, setCategory] = useState(initialCategory);
  const [state, setState] = useState("");
  const [district, setDistrict] = useState("");
  const [radius, setRadius] = useState(25);
  const [sort, setSort] = useState<"relevance" | "distance">("relevance");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [view, setView] = useState<"map" | "list">("map");
  const [selected, setSelected] = useState<Office | null>(null);
  const [loading, setLoading] = useState(true);
  const { geo, request } = useGeolocation();
  const firstRender = useRef(true);

  // auto-request location when arriving via ?nearby=1
  useEffect(() => {
    if (nearby && firstRender.current && geo.status === "idle") {
      request();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nearby]);

  const userLoc = geo.status === "granted" && geo.lat != null && geo.lng != null ? { lat: geo.lat, lng: geo.lng } : null;

  const resolvedLocation = useMemo(() => {
    if (userLoc) return userLoc;
    if (debouncedQ.trim()) {
      const l = matchLocation(debouncedQ) ?? pinToLocation(debouncedQ.replace(/\D/g, ""));
      if (l) return { lat: l.lat, lng: l.lng };
    }
    return null;
  }, [userLoc, debouncedQ]);

  const results = useMemo<Ranked<Office>[]>(() => {
    return searchOffices({
      q: debouncedQ,
      lat: resolvedLocation?.lat,
      lng: resolvedLocation?.lng,
      radiusKm: radius,
      category: category || null,
      state: state || null,
      district: district || null,
      limit: 60
    });
  }, [debouncedQ, resolvedLocation, radius, category, state, district]);

  // first render → run search immediately with initial params
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      setLoading(true);
      const t = setTimeout(() => setLoading(false), 400);
      return () => clearTimeout(t);
    }
  }, []);

  useEffect(() => {
    if (firstRender.current) return;
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 200);
    return () => clearTimeout(t);
  }, [debouncedQ, radius, category, state, district, resolvedLocation]);

  const sorted = useMemo(() => {
    const list = [...results];
    if (sort === "distance") {
      list.sort((a, b) => (a.distanceKm ?? 9999) - (b.distanceKm ?? 9999));
    }
    return list;
  }, [results, sort]);

  const zeroHits = sorted.length === 0 && !loading;
  const suggestions = useMemo(() => (zeroHits ? zeroResultSuggestions(debouncedQ) : []), [zeroHits, debouncedQ]);
  const relatedServices = useMemo(() => (zeroHits ? matchService(debouncedQ, 3) : []), [zeroHits, debouncedQ]);

  const center: [number, number] = useMemo(
    () => [resolvedLocation?.lat ?? DEFAULT_CENTER[0], resolvedLocation?.lng ?? DEFAULT_CENTER[1]],
    [resolvedLocation]
  );

  const clearFilters = () => {
    setCategory("");
    setState("");
    setDistrict("");
    setRadius(25);
    setSort("relevance");
  };

  const handleLocate = useCallback(() => {
    request();
  }, [request]);

  const mapProps = {
    offices: sorted.map((r) => r.item),
    center,
    selected,
    onSelect: setSelected,
    user: userLoc,
    onLocate: handleLocate,
    onBrowseList: () => setView("list")
  };

  return (
    <div className="relative flex flex-col pt-[104px] md:pt-[96px]" style={{ height: "100dvh" }}>
      {/* top bar */}
      <div className="border-b border-navy-900/8 bg-white/95 backdrop-blur">
        <div className="container-civic flex items-center gap-2 py-3">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" aria-hidden />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search services, offices, or places… e.g. RTO, hospital near me"
              className="w-full rounded-xl border border-navy-900/12 bg-surface py-2.5 pl-10 pr-16 text-sm font-medium text-navy-900 placeholder:text-navy-400 focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-500/15"
              aria-label="Search offices"
            />
            {q && (
              <button onClick={() => setQ("")} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-navy-400 hover:bg-navy-100" aria-label="Clear search">
                <X className="h-4 w-4" aria-hidden />
              </button>
            )}
          </div>

          <button onClick={() => setFiltersOpen(true)} className="btn-secondary !px-3.5 !py-2.5 text-xs" aria-label="Open filters">
            <SlidersHorizontal className="h-4 w-4" aria-hidden />
            <span className="hidden sm:inline">Filters</span>
            {(category || state || district) && <span className="flex h-4 w-4 items-center justify-center rounded-full bg-primary-600 text-[9px] font-bold text-white">{Number(!!category) + Number(!!state) + Number(!!district)}</span>}
          </button>

          <button onClick={handleLocate} className={`btn-primary !px-3.5 !py-2.5 text-xs ${geo.status === "denied" ? "opacity-60" : ""}`} aria-label="Use my location">
            <LocateFixed className="h-4 w-4" aria-hidden />
            <span className="hidden sm:inline">{geo.status === "granted" ? "Located" : "Near Me"}</span>
          </button>
        </div>

        {/* category chips (scrollable) */}
        <div className="container-civic overflow-x-auto pb-2.5">
          <div className="flex w-max gap-2">
            <button onClick={() => setCategory("")} className={`chip ${!category ? "chip-active" : ""}`}>
              All
            </button>
            {OFFICE_CATEGORIES.map((c) => (
              <button key={c.id} onClick={() => setCategory(category === c.id ? "" : c.id)} className={`chip ${category === c.id ? "chip-active" : ""}`}>
                <span aria-hidden>{c.emoji}</span> {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex min-h-0 flex-1">
        {/* left panel: list */}
        <div className="hidden w-[400px] shrink-0 flex-col border-r border-navy-900/8 bg-surface lg:flex">
          <ListPanelHeader
            count={sorted.length}
            sort={sort}
            onSort={setSort}
            loading={loading}
            usingLocation={!!userLoc}
            onClear={clearFilters}
          />
          <div className="min-h-0 flex-1 overflow-y-auto p-4 pt-2">
            <ResultsBody
              loading={loading}
              sorted={sorted}
              selected={selected}
              onSelect={setSelected}
              zeroHits={zeroHits}
              suggestions={suggestions}
              relatedServices={relatedServices}
              onPickSuggestion={(v) => setQ(v)}
              usingLocation={!!userLoc}
              onLocate={handleLocate}
              geoDenied={geo.status === "denied"}
            />
          </div>
        </div>

        {/* map (desktop) / view area (mobile) */}
        <div className="relative min-w-0 flex-1 bg-navy-100">
          {/* mobile view toggle */}
          <div className="absolute left-1/2 top-3 z-[950] -translate-x-1/2 lg:hidden">
            <div className="flex rounded-xl border border-navy-900/10 bg-white p-1 shadow-card">
              <button onClick={() => setView("map")} className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition-colors ${view === "map" ? "bg-primary-600 text-white" : "text-navy-600"}`}>
                <MapIcon className="h-3.5 w-3.5" aria-hidden /> Map
              </button>
              <button onClick={() => setView("list")} className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition-colors ${view === "list" ? "bg-primary-600 text-white" : "text-navy-600"}`}>
                <List className="h-3.5 w-3.5" aria-hidden /> List ({sorted.length})
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {view === "map" ? (
              <motion.div key="map" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0">
                <OfficeMap {...mapProps} />
              </motion.div>
            ) : (
              <motion.div key="list" initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute inset-0 overflow-y-auto bg-surface p-4 pt-16">
                <ListPanelHeader
                  count={sorted.length}
                  sort={sort}
                  onSort={setSort}
                  loading={loading}
                  usingLocation={!!userLoc}
                  onClear={clearFilters}
                  compact
                />
                <ResultsBody
                  loading={loading}
                  sorted={sorted}
                  selected={selected}
                  onSelect={setSelected}
                  zeroHits={zeroHits}
                  suggestions={suggestions}
                  relatedServices={relatedServices}
                  onPickSuggestion={(v) => setQ(v)}
                  usingLocation={!!userLoc}
                  onLocate={handleLocate}
                  geoDenied={geo.status === "denied"}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* filters drawer */}
      <AnimatePresence>
        {filtersOpen && (
          <motion.div
            className="fixed inset-0 z-[1000] flex items-end justify-center sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Filters"
          >
            <div className="absolute inset-0 bg-navy-950/50 backdrop-blur-sm" onClick={() => setFiltersOpen(false)} />
            <motion.div
              className="relative z-10 w-full max-w-md rounded-t-3xl bg-white p-6 shadow-modal sm:rounded-3xl"
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
            >
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-base font-bold text-navy-900">
                  <Filter className="h-4 w-4 text-primary-600" aria-hidden /> Filters
                </h2>
                <button onClick={() => setFiltersOpen(false)} className="btn-ghost !px-2.5 !py-2" aria-label="Close filters">
                  <X className="h-5 w-5" aria-hidden />
                </button>
              </div>
              <div className="mt-5 space-y-5">
                <div>
                  <label className="label-civic" htmlFor="f-state">State</label>
                  <select id="f-state" value={state} onChange={(e) => setState(e.target.value)} className="input-civic">
                    <option value="">All states</option>
                    {STATES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label-civic" htmlFor="f-district">District</label>
                  <select id="f-district" value={district} onChange={(e) => setDistrict(e.target.value)} className="input-civic">
                    <option value="">All districts</option>
                    {DISTRICTS.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label-civic" htmlFor="f-radius">Search radius {userLoc ? `· ${radius} km` : "(needs location)"}</label>
                  <input
                    id="f-radius"
                    type="range"
                    min={5}
                    max={60}
                    step={5}
                    value={radius}
                    onChange={(e) => setRadius(Number(e.target.value))}
                    className="w-full accent-primary-600"
                    disabled={!userLoc}
                  />
                  <div className="flex justify-between text-[10px] font-semibold text-navy-400">
                    <span>5 km</span>
                    <span>60 km</span>
                  </div>
                </div>
                <div>
                  <label className="label-civic" htmlFor="f-sort">Sort by</label>
                  <select id="f-sort" value={sort} onChange={(e) => setSort(e.target.value as "relevance" | "distance")} className="input-civic">
                    <option value="relevance">Relevance</option>
                    <option value="distance">Distance {!userLoc ? "(share location to use)" : ""}</option>
                  </select>
                </div>
                <div className="flex gap-2 pt-1">
                  <button onClick={clearFilters} className="btn-secondary flex-1">Reset</button>
                  <button onClick={() => setFiltersOpen(false)} className="btn-primary flex-1">Apply</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* mobile bottom sheet with selected office */}
      <BottomSheet open={!!selected} onClose={() => setSelected(null)} title={selected?.name ?? ""}>
        {selected && <OfficeCard office={selected} distanceKm={sorted.find((r) => r.item.id === selected.id)?.distanceKm} />}
      </BottomSheet>
    </div>
  );
}

function ListPanelHeader({
  count,
  sort,
  onSort,
  loading,
  usingLocation,
  onClear,
  compact = false
}: {
  count: number;
  sort: "relevance" | "distance";
  onSort: (s: "relevance" | "distance") => void;
  loading: boolean;
  usingLocation: boolean;
  onClear: () => void;
  compact?: boolean;
}) {
  return (
    <div className={`flex items-center justify-between gap-3 ${compact ? "px-1 pt-1 pb-3" : "px-4 pb-2 pt-4"}`}>
      <p className="text-xs font-semibold text-navy-600">
        {loading ? <Loader2 className="mr-1 inline h-3.5 w-3.5 animate-spin text-primary-600" aria-hidden /> : null}
        {count} {count === 1 ? "office" : "offices"}
      </p>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onSort("relevance")}
          className={`rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition-colors ${sort === "relevance" ? "bg-navy-900 text-white" : "text-navy-500 hover:bg-navy-100"}`}
        >
          Relevance
        </button>
        <button
          onClick={() => onSort("distance")}
          className={`rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition-colors ${sort === "distance" ? "bg-navy-900 text-white" : "text-navy-500 hover:bg-navy-100"}`}
          title={usingLocation ? "Sort by distance" : "Share location to sort by distance"}
        >
          Distance {!usingLocation && "·"}
        </button>
      </div>
    </div>
  );
}

function ResultsBody({
  loading,
  sorted,
  selected,
  onSelect,
  zeroHits,
  suggestions,
  relatedServices,
  onPickSuggestion,
  usingLocation,
  onLocate,
  geoDenied
}: {
  loading: boolean;
  sorted: Ranked<Office>[];
  selected: Office | null;
  onSelect: (o: Office | null) => void;
  zeroHits: boolean;
  suggestions: { kind: string; label: string; value: string }[];
  relatedServices: { item: { slug: string; name: string }; score: number }[];
  onPickSuggestion: (v: string) => void;
  usingLocation: boolean;
  onLocate: () => void;
  geoDenied: boolean;
}) {
  if (loading) {
    return (
      <div className="space-y-3">
        {[0, 1, 2, 3].map((i) => (
          <OfficeCardSkeletonRow key={i} />
        ))}
      </div>
    );
  }

  if (zeroHits) {
    return (
      <div className="space-y-4">
        <EmptyState
          icon={Search}
          title="We couldn't find an exact match"
          description="Try a nearby category, a related service, or a broader location."
        />
        {suggestions.length > 0 && (
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-navy-400">You might mean</p>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((s, i) => (
                <button key={i} onClick={() => onPickSuggestion(s.value)} className="chip">
                  <Sparkles className="h-3 w-3 text-primary-500" aria-hidden /> {s.label}
                </button>
              ))}
            </div>
          </div>
        )}
        {relatedServices.length > 0 && (
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-navy-400">Related services</p>
            <div className="space-y-2">
              {relatedServices.map((r) => (
                <a key={r.item.slug} href={`/services/${r.item.slug}`} className="block rounded-xl border border-navy-900/8 bg-white px-4 py-3 text-sm font-semibold text-navy-800 transition-colors hover:border-primary-300 hover:bg-primary-50">
                  {r.item.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {!usingLocation && !geoDenied && (
        <button onClick={onLocate} className="flex w-full items-center gap-2 rounded-xl border border-dashed border-primary-300 bg-primary-50/60 px-4 py-2.5 text-xs font-semibold text-primary-700 transition-colors hover:bg-primary-50">
          <LocateFixed className="h-4 w-4" aria-hidden /> Sort results by distance — use my location
        </button>
      )}
      {sorted.map((r, i) => (
        <button key={r.item.id} className="block w-full text-left" onClick={() => onSelect(r.item)} aria-pressed={selected?.id === r.item.id}>
          <OfficeCard office={r.item} distanceKm={r.distanceKm} index={i} />
        </button>
      ))}
    </div>
  );
}
