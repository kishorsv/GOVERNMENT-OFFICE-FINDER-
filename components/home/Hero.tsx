"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BadgeCheck, MapPin, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { SmartSearch, type SearchResult } from "../search/SmartSearch";
import { useI18n } from "@/lib/i18n";
import { OFFICES } from "@/data/offices";
import { SERVICES } from "@/data/services";

const EXAMPLE_SUGGESTIONS = [
  "Income Certificate",
  "Birth Certificate",
  "RTO",
  "Government Hospital",
  "Police Station",
  "Land Records",
  "Scholarship",
  "Pension",
  "Employment Office"
];

export function Hero() {
  const router = useRouter();
  const reduce = useReducedMotion();
  const { t } = useI18n();

  const dots = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        top: `${8 + ((i * 37) % 82)}%`,
        left: `${5 + ((i * 53) % 88)}%`,
        delay: `${(i % 6) * 0.5}s`,
        size: i % 3 === 0 ? 8 : 5
      })),
    []
  );

  const onNavigate = (r: SearchResult) => router.push(r.href);

  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      {/* animated background */}
      <div className="absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950" />
        <div className="absolute inset-0 bg-grid opacity-[0.12]" />
        <div
          className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-primary-700/30 blur-[130px] animate-gradient-shift"
          style={{ backgroundSize: "200% 200%" }}
        />
        <div
          className="absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-mint-600/15 blur-[120px] animate-drift"
        />
        <svg className="absolute inset-0 h-full w-full opacity-[0.15]" viewBox="0 0 1200 600" fill="none" preserveAspectRatio="xMidYMid slice">
          {reduce ? null : (
            <>
              <path d="M0 380 C 200 320, 340 460, 560 400 S 950 300, 1200 360" stroke="#5F8EF4" strokeWidth="1.5" strokeDasharray="4 7" />
              <path d="M0 460 C 260 420, 420 540, 640 470 S 980 380, 1200 440" stroke="#17A06E" strokeWidth="1" strokeDasharray="3 9" opacity="0.7" />
              <path d="M120 120 C 320 90, 520 200, 760 150 S 1050 90, 1200 130" stroke="#F28D42" strokeWidth="1" strokeDasharray="2 10" opacity="0.5" />
              {dots.map((d) => (
                <circle key={d.id} cx={`${(parseFloat(d.left) / 100) * 1200}`} cy={`${(parseFloat(d.top) / 100) * 600}`} r="3" fill="#fff" opacity="0.5" />
              ))}
            </>
          )}
        </svg>
        {!reduce &&
          dots.map((d) => (
            <span
              key={d.id}
              className="hero-dot"
              style={{
                top: d.top,
                left: d.left,
                width: d.size,
                height: d.size,
                animationDelay: d.delay
              }}
            />
          ))}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-950 to-transparent" />
      </div>

      <div className="container-civic relative pb-24 pt-32 sm:pb-32 sm:pt-40">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/80 backdrop-blur">
            <BadgeCheck className="h-3.5 w-3.5 text-mint-400" aria-hidden />
            Independent civic-information platform · India
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-6xl lg:text-[4.25rem] text-balance">
            {t("hero.headline")}
            <span className="mt-1 block bg-gradient-to-r from-primary-300 via-white to-mint-300 bg-clip-text text-transparent">
              {t("hero.headline2")}
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg text-pretty">
            {t("hero.sub")}
          </p>

          <div className="mx-auto mt-9 max-w-2xl">
            <SmartSearch onNavigate={onNavigate} size="lg" />
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs font-medium text-white/50">Popular:</span>
              {EXAMPLE_SUGGESTIONS.slice(0, 6).map((s) => (
                <button
                  key={s}
                  onClick={() => router.push(`/offices?q=${encodeURIComponent(s)}`)}
                  className="rounded-full border border-white/12 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/75 backdrop-blur transition-all duration-200 hover:border-white/30 hover:bg-white/10 hover:text-white"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="/offices?nearby=1" className="btn-primary w-full !px-7 !py-3.5 sm:w-auto">
              <MapPin className="h-4 w-4" aria-hidden /> {t("hero.cta.offices")}
            </a>
            <a href="/services" className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all duration-200 hover:bg-white/10 sm:w-auto">
              {t("hero.cta.services")}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </a>
          </div>
        </motion.div>

        {/* floating proof cards */}
        {!reduce && (
          <div className="pointer-events-none absolute right-[6%] top-[24%] hidden animate-float lg:block" style={{ animationDelay: "0.8s" }}>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.9 }} className="glass rounded-2xl p-4 shadow-card-hover">
              <p className="flex items-center gap-2 text-xs font-bold text-navy-900">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-mint-100 text-base">🏥</span>
                Government Hospital
              </p>
              <p className="mt-1 text-[11px] font-semibold text-mint-700">✓ Verified · 1.2 km away</p>
            </motion.div>
          </div>
        )}
        {!reduce && (
          <div className="pointer-events-none absolute left-[5%] top-[58%] hidden animate-float lg:block" style={{ animationDelay: "2s" }}>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2 }} className="glass rounded-2xl p-4 shadow-card-hover">
              <p className="flex items-center gap-2 text-xs font-bold text-navy-900">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-100 text-base">🚌</span>
                RTO Bengaluru Central
              </p>
              <p className="mt-1 text-[11px] font-semibold text-primary-700">✓ Verified record · 3.8 km</p>
            </motion.div>
          </div>
        )}

        <motion.p
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="mt-16 flex items-center justify-center gap-2 text-xs text-white/45"
        >
          <Sparkles className="h-3.5 w-3.5 text-primary-300" aria-hidden />
          {OFFICES.length} curated offices · {SERVICES.length} services · every record sourced &amp; dated
        </motion.p>
      </div>
    </section>
  );
}


