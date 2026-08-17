"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Reveal } from "../ui/Reveal";

const EXAMPLES = [
  "I need to register my vehicle.",
  "Where can I get an income certificate?",
  "I want to apply for a pension."
];

export function WhereGoSection() {
  const [q, setQ] = useState("");
  return (
    <section className="section-pad" aria-labelledby="where-go">
      <div className="container-civic">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary-700 via-primary-800 to-navy-900 p-8 text-white shadow-modal sm:p-12">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" aria-hidden />
            <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-mint-500/20 blur-3xl" aria-hidden />
            <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
              <div>
                <span className="eyebrow !border-white/20 !bg-white/10 !text-white">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden /> Where Should I Go?
                </span>
                <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                  Tell us what you need. We'll tell you where to go.
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                  Type a problem or need and get the recommended service, the department, the likely office type and the
                  nearest offices — with distance, verification status and directions.
                </p>
                <form
                  className="mt-6 flex flex-col gap-3 sm:flex-row"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (q.trim()) window.location.href = `/where-should-i-go?q=${encodeURIComponent(q.trim())}`;
                  }}
                >
                  <input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="e.g. I need to register my vehicle"
                    aria-label="Describe what you need"
                    className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3.5 text-sm text-white placeholder:text-white/50 backdrop-blur focus:border-white/40 focus:outline-none focus:ring-4 focus:ring-white/15"
                  />
                  <button type="submit" className="btn-navy shrink-0 !bg-white !text-navy-900 hover:!bg-primary-50">
                    Find My Office <ArrowRight className="h-4 w-4" aria-hidden />
                  </button>
                </form>
                <div className="mt-4 flex flex-wrap gap-2">
                  {EXAMPLES.map((ex) => (
                    <Link key={ex} href={`/where-should-i-go?q=${encodeURIComponent(ex)}`} className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/75 transition-colors hover:bg-white/15">
                      {ex}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="hidden lg:block">
                <div className="rounded-2xl border border-white/15 bg-navy-950/50 p-5 backdrop-blur">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-white/50">Recommended for</p>
                  <p className="mt-2 flex items-center gap-2 text-sm font-bold text-white">
                    <span aria-hidden>🚗</span> “I need to register my vehicle.”
                  </p>
                  <div className="mt-4 space-y-2.5">
                    {[
                      { k: "Recommended Service", v: "Vehicle Registration" },
                      { k: "Department", v: "Transport Department" },
                      { k: "Likely Office", v: "RTO (Regional Transport Office)" }
                    ].map((r) => (
                      <div key={r.k} className="flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5">
                        <span className="text-[11px] font-medium text-white/55">{r.k}</span>
                        <span className="text-xs font-bold text-white">{r.v}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 rounded-xl bg-mint-500/15 px-3.5 py-2.5 text-[11px] font-semibold text-mint-300">
                    3 nearby offices · RTO Bengaluru Central (3.8 km)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
