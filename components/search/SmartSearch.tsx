"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Building2, FileText, Loader2, MapPin, Mic, MicOff, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useDebouncedValue, useVoiceSearch } from "@/lib/hooks";
import { searchAll, type SearchResponse } from "@/lib/search";
import { formatDistance } from "@/lib/geo";

export interface SearchResult {
  kind: "office" | "service" | "suggestion";
  label: string;
  sub?: string;
  href: string;
  emoji?: string;
}

interface SmartSearchProps {
  onNavigate: (r: SearchResult) => void;
  initialValue?: string;
  size?: "lg" | "md";
  placeholder?: string;
  autoFocus?: boolean;
  /** Called when the user submits a plain query (no direct pick). */
  onSubmitQuery?: (q: string) => void;
}

export function SmartSearch({ onNavigate, initialValue = "", size = "lg", placeholder, autoFocus }: SmartSearchProps) {
  const [q, setQ] = useState(initialValue);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<SearchResponse | null>(null);
  const debounced = useDebouncedValue(q, 280);
  const boxRef = useRef<HTMLDivElement>(null);

  const onVoice = (transcript: string) => {
    setQ(transcript);
  };
  const voice = useVoiceSearch(onVoice);

  useEffect(() => {
    if (!debounced.trim() || debounced.trim().length < 2) {
      setResults(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    const t = setTimeout(() => {
      const res = searchAll({ q: debounced, limit: 8 });
      setResults(res);
      setLoading(false);
    }, 120);
    return () => clearTimeout(t);
  }, [debounced]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const suggestions: { emoji: string; label: string }[] = [
    { emoji: "📜", label: "Income Certificate" },
    { emoji: "👶", label: "Birth Certificate" },
    { emoji: "🚌", label: "RTO" },
    { emoji: "🏥", label: "Government Hospital" },
    { emoji: "👮", label: "Police Station" },
    { emoji: "🗺️", label: "Land Records" },
    { emoji: "🎓", label: "Scholarship" },
    { emoji: "🛡️", label: "Pension" },
    { emoji: "💼", label: "Employment Office" }
  ];

  const pick = (r: SearchResult) => {
    setOpen(false);
    onNavigate(r);
  };

  const submit = () => {
    if (!q.trim()) return;
    setOpen(false);
    onNavigate({ kind: "suggestion", label: q.trim(), href: `/offices?q=${encodeURIComponent(q.trim())}` });
  };

  return (
    <div ref={boxRef} className="relative w-full">
      <div
        className={`group relative flex items-center rounded-2xl border border-navy-900/12 bg-white shadow-card transition-all duration-300 focus-within:border-primary-400 focus-within:shadow-glow ${
          size === "lg" ? "px-4 py-1.5" : "px-3 py-1"
        }`}
      >
        <Search className={`shrink-0 text-navy-400 transition-colors group-focus-within:text-primary-600 ${size === "lg" ? "h-5 w-5" : "h-4 w-4"}`} aria-hidden />
        <input
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          placeholder={placeholder ?? "What government service or office are you looking for?"}
          autoFocus={autoFocus}
          aria-label="Search government services and offices"
          className={`w-full bg-transparent font-medium text-navy-900 placeholder:text-navy-400 focus:outline-none ${
            size === "lg" ? "px-3 py-3.5 text-[15px]" : "px-2.5 py-2.5 text-sm"
          }`}
        />
        <AnimatePresence>
          {q && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => setQ("")}
              className="rounded-full p-1.5 text-navy-400 hover:bg-navy-50 hover:text-navy-700"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" aria-hidden />
            </motion.button>
          )}
        </AnimatePresence>
        {voice.supported && (
          <button
            onClick={voice.toggle}
            className={`rounded-full p-2 transition-all duration-200 ${
              voice.listening ? "animate-pulse bg-red-100 text-red-600" : "text-navy-400 hover:bg-primary-50 hover:text-primary-600"
            }`}
            aria-label={voice.listening ? "Stop voice search" : "Search by voice"}
            title="Voice search"
          >
            {voice.listening ? <MicOff className="h-4 w-4" aria-hidden /> : <Mic className="h-4 w-4" aria-hidden />}
          </button>
        )}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.99 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-modal"
            role="listbox"
          >
            {loading ? (
              <div className="space-y-2 p-4">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="skeleton h-9 w-full" />
                ))}
              </div>
            ) : results ? (
              <div className="max-h-[min(420px,60vh)] overflow-y-auto p-2">
                {results.services.length > 0 && (
                  <div>
                    <p className="px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-widest text-navy-400">Services</p>
                    {results.services.slice(0, 3).map((r) => (
                      <button
                        key={r.item.id}
                        onClick={() => pick({ kind: "service", label: r.item.name, sub: `${r.item.category} · ${r.reasons[0] ?? ""}`, href: `/services/${r.item.slug}`, emoji: "📄" })}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-primary-50"
                      >
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                          <FileText className="h-4 w-4" aria-hidden />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-semibold text-navy-900">{r.item.name}</span>
                          <span className="block truncate text-xs text-navy-500">{r.item.shortDescription}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                )}
                {results.offices.length > 0 && (
                  <div>
                    <p className="px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-widest text-navy-400">Offices</p>
                    {results.offices.slice(0, 4).map((r) => (
                      <button
                        key={r.item.id}
                        onClick={() =>
                          pick({
                            kind: "office",
                            label: r.item.name,
                            sub: `${r.item.officeType} · ${r.item.district}${r.distanceKm != null ? ` · ${formatDistance(r.distanceKm)}` : ""}`,
                            href: `/offices/${r.item.slug}`,
                            emoji: "🏛️"
                          })
                        }
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-primary-50"
                      >
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy-50 text-navy-600">
                          <Building2 className="h-4 w-4" aria-hidden />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-semibold text-navy-900">{r.item.name}</span>
                          <span className="block truncate text-xs text-navy-500">
                            {r.item.officeType} · {r.item.district}
                            {r.distanceKm != null ? ` · ${formatDistance(r.distanceKm)}` : ""}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                )}
                {results.suggestions.length > 0 && (
                  <div>
                    <p className="px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-widest text-navy-400">Try</p>
                    {results.suggestions.slice(0, 3).map((s, i) => (
                      <button
                        key={i}
                        onClick={() => pick({ kind: "suggestion", label: s.label, sub: s.kind === "office" ? "Office category" : s.kind === "service" ? "Government service" : "Browse category", href: `/offices?q=${encodeURIComponent(s.value)}` })}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-medium text-navy-700 hover:bg-navy-50"
                      >
                        <MapPin className="h-4 w-4 text-navy-400" aria-hidden />
                        {s.label}
                      </button>
                    ))}
                  </div>
                )}
                {results.zeroResult && (
                  <p className="px-3 py-4 text-sm text-navy-500">
                    No exact match — press Enter to explore related options.
                  </p>
                )}
              </div>
            ) : q.trim().length < 2 ? (
              <div className="p-4">
                <p className="px-1 pb-2 text-[10px] font-bold uppercase tracking-widest text-navy-400">Popular searches</p>
                <div className="flex flex-wrap gap-2">
                  {suggestions.map((s) => (
                    <button
                      key={s.label}
                      onClick={() => {
                        setQ(s.label);
                        setOpen(false);
                        onNavigate({ kind: "suggestion", label: s.label, href: `/offices?q=${encodeURIComponent(s.label)}`, emoji: s.emoji });
                      }}
                      className="chip"
                    >
                      <span aria-hidden>{s.emoji}</span> {s.label}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


