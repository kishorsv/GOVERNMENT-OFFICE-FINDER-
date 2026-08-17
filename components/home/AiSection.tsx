"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Building2, ExternalLink, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function AiSection() {
  const reduce = useReducedMotion();
  return (
    <section className="section-pad overflow-hidden bg-gradient-to-b from-surface to-white" aria-labelledby="civic-ai">
      <div className="container-civic grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Civic AI"
            title="Your guide to finding government services"
            description="Ask in plain language. Civic AI understands intent, searches the verified knowledge base, considers your location when you allow it, and always shows its sources."
          />
          <ul className="space-y-3.5">
            {[
              { Icon: Sparkles, text: "Understands natural language — services, problems, departments and offices" },
              { Icon: Building2, text: "Returns relevant offices with distance and verification status" },
              { Icon: ShieldCheck, text: "Every answer grounded in the CivicFind database with official links" }
            ].map(({ Icon, text }) => (
              <li key={text} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <p className="text-sm font-medium leading-relaxed text-navy-700">{text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Link href="/ai" className="btn-primary group">
              Ask Civic AI
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </div>

        <Reveal delay={0.15}>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-primary-200/50 via-transparent to-mint-200/50 blur-2xl" aria-hidden />
            <div className="relative overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-card-hover">
              <div className="flex items-center gap-2 border-b border-navy-900/8 bg-navy-950 px-5 py-3.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary-600 text-white">
                  <Sparkles className="h-4 w-4" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-bold text-white">Civic AI</p>
                  <p className="text-[10px] font-medium text-white/55">Grounded in verified sources</p>
                </div>
                <span className="ml-auto flex items-center gap-1.5 rounded-full bg-mint-500/15 px-2.5 py-1 text-[10px] font-bold text-mint-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-mint-400" /> Online
                </span>
              </div>
              <div className="space-y-4 p-5">
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-primary-600 px-4 py-3 text-sm font-medium text-white">
                  I need a birth certificate. Where do I go?
                </div>
                <div className="max-w-[92%] rounded-2xl rounded-bl-md border border-navy-900/8 bg-surface px-4 py-3.5">
                  <p className="text-[13px] leading-relaxed text-navy-800">
                    Here's what I found based on your location:
                  </p>
                  <p className="mt-2 text-sm font-bold text-navy-900">Birth Certificate</p>
                  <p className="text-xs font-medium text-navy-500">
                    Relevant authority: Local Civil Registration Authority (municipal / panchayat)
                  </p>
                  <div className="mt-3 space-y-2">
                    {[
                      { name: "BBMP Koramangala Ward Office", d: "1.8 km", ok: true },
                      { name: "Bengaluru South Taluk Office", d: "3.4 km", ok: false }
                    ].map((o) => (
                      <div key={o.name} className="flex items-center justify-between rounded-xl bg-white px-3 py-2 shadow-sm">
                        <span className="text-xs font-semibold text-navy-800">{o.name}</span>
                        <span className={`text-[11px] font-bold ${o.ok ? "text-mint-600" : "text-amber-600"}`}>
                          {o.ok ? "✓ Verified" : "Needs review"} · {o.d}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 flex items-center gap-2 rounded-xl bg-mint-50 px-3 py-2.5 text-[11px] font-semibold text-mint-700">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
                    Official Source: Seva Sindhu — Karnataka e-Governance
                    <ExternalLink className="h-3 w-3" aria-hidden />
                  </div>
                  <p className="mt-2.5 text-[10px] leading-relaxed text-navy-400">
                    Requirements and procedures can change. Please confirm the latest information through the official
                    source.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 pl-1">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="h-2 w-2 rounded-full bg-primary-300 animate-typing-dot" style={{ animationDelay: `${i * 0.18}s` }} aria-hidden />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
