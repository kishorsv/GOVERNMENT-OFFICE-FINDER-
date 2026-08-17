"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, LocateFixed, Maximize2, Navigation } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { OFFICE_CATEGORIES } from "@/data/types";

export function MapPreview() {
  const reduce = useReducedMotion();
  const markers = useMemo(() => {
    const cats = OFFICE_CATEGORIES.filter((c) => ["healthcare", "transport", "police", "administrative", "fire"].includes(c.id));
    return Array.from({ length: 9 }, (_, i) => ({
      id: i,
      top: `${12 + ((i * 31) % 70)}%`,
      left: `${8 + ((i * 41) % 80)}%`,
      emoji: cats[i % cats.length].emoji,
      delay: `${(i % 5) * 0.6}s`,
      label: ["Government Hospital", "RTO Central", "Police Station", "District Office", "Fire Station", "Taluk Office", "PHC Jayanagar", "Sub-Registrar", "BBMP Ward"][i]
    }));
  }, []);

  return (
    <section className="section-pad overflow-hidden bg-navy-950" aria-labelledby="map-preview">
      <div className="container-civic grid items-center gap-10 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Interactive Map"
            title="Government Services Near You"
            description="Use your location — or enter a city, district or PIN code — to see nearby offices with distances, categories, availability and verification status. A list view always accompanies the map."
          />
          <ul className="space-y-3">
            {[
              "Nearby search with distance & radius filtering",
              "14 office categories with clear markers & clustering",
              "One-tap directions to the right office",
              "Works without an account — location is only used when you allow it"
            ].map((t) => (
              <li key={t} className="flex items-start gap-3 text-sm font-medium text-white/75">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mint-400" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/map" className="btn-primary group">
              <LocateFixed className="h-4 w-4" aria-hidden /> Open Interactive Map
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </Link>
            <Link href="/offices" className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/10">
              Browse as List
            </Link>
          </div>
        </div>

        <Reveal delay={0.15}>
          <div className="relative">
            <div className="absolute -inset-6 rounded-[2.5rem] bg-primary-600/20 blur-3xl" aria-hidden />
            <Link href="/map" className="group relative block overflow-hidden rounded-3xl border border-white/10 bg-[#0d1f42] shadow-modal">
              {/* map canvas */}
              <div className="relative h-[420px] w-full sm:h-[460px]" aria-hidden>
                <div className="absolute inset-0 bg-grid opacity-[0.16]" />
                <svg className="absolute inset-0 h-full w-full opacity-30" viewBox="0 0 600 460" fill="none">
                  <path d="M0 140 C 120 100, 240 180, 380 130 S 560 90, 600 120" stroke="#5F8EF4" strokeWidth="2" strokeDasharray="6 8" />
                  <path d="M0 320 C 160 280, 300 380, 460 320 S 580 280, 600 300" stroke="#17A06E" strokeWidth="1.5" strokeDasharray="4 10" />
                  <path d="M120 0 C 90 160, 220 260, 170 460" stroke="#fff" strokeWidth="1" strokeDasharray="3 9" opacity="0.5" />
                  <path d="M480 0 C 460 140, 560 240, 520 460" stroke="#fff" strokeWidth="1" strokeDasharray="3 9" opacity="0.4" />
                  <circle cx="300" cy="230" r="130" fill="#2451DC" opacity="0.08" />
                  <circle cx="300" cy="230" r="85" fill="#2451DC" opacity="0.1" />
                </svg>

                {!reduce &&
                  markers.map((m) => (
                    <motion.div
                      key={m.id}
                      className="absolute"
                      style={{ top: m.top, left: m.left, animationDelay: m.delay }}
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: parseFloat(m.delay) }}
                    >
                      <span className="relative flex h-9 w-9 items-center justify-center rounded-2xl border-2 border-white bg-primary-600 text-base shadow-card-hover">
                        <span aria-hidden>{m.emoji}</span>
                        <span className="absolute inset-0 rounded-2xl bg-primary-500/50 animate-ping" style={{ animationDuration: "2.6s" }} aria-hidden />
                      </span>
                    </motion.div>
                  ))}

                {/* user location */}
                <div className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2" aria-hidden>
                  <span className="relative flex h-5 w-5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint-400 opacity-60" style={{ animationDuration: "2s" }} />
                    <span className="relative inline-flex h-5 w-5 rounded-full border-2 border-white bg-mint-500" />
                  </span>
                </div>

                {/* floating result card */}
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/20 bg-navy-950/85 p-4 backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 text-sm font-bold text-white">
                        <span aria-hidden>🏥</span> Government Hospital
                        <span className="rounded-full bg-mint-500/20 px-2 py-0.5 text-[10px] font-bold text-mint-300">✓ Verified</span>
                      </p>
                      <p className="mt-0.5 truncate text-xs text-white/60">Koramangala Primary Health Centre · 1.2 km away</p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-600 text-white transition-transform duration-300 group-hover:scale-110">
                      <Navigation className="h-4 w-4" aria-hidden />
                    </span>
                  </div>
                </div>

                {/* map controls mock */}
                <div className="absolute right-3 top-3 flex flex-col gap-2" aria-hidden>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-navy-950/70 text-white backdrop-blur">＋</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-navy-950/70 text-white backdrop-blur">−</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-navy-950/70 text-mint-400 backdrop-blur">
                    <LocateFixed className="h-4 w-4" aria-hidden />
                  </span>
                </div>
                <span className="absolute right-3 bottom-24 flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-navy-950/70 text-white backdrop-blur">
                  <Maximize2 className="h-4 w-4" aria-hidden />
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 text-[11px] font-medium text-white/55">
                <span>Bengaluru · Karnataka</span>
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-mint-400" /> 40+ offices mapped
                </span>
              </div>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
