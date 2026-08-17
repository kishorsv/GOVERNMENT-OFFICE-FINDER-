import type { Metadata } from "next";
import { Phone, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Disclaimer } from "@/components/ui/Disclaimer";

export const metadata: Metadata = {
  title: "Emergency Services",
  description:
    "National emergency helplines in India — 112 for emergencies, police 100, fire 101, ambulance 102/108, disaster 1077, women helpline 181 and more."
};

const HELP_LINES = [
  { number: "112", title: "All-in-one Emergency", sub: "National emergency number — police, fire, medical, disaster", cls: "from-red-600 to-red-700" },
  { number: "100", title: "Police", sub: "Police emergency response", cls: "from-navy-800 to-navy-950" },
  { number: "101", title: "Fire & Rescue", sub: "Fire and rescue services", cls: "from-orange-500 to-red-600" },
  { number: "102", title: "Ambulance", sub: "Medical ambulance (varies by state)", cls: "from-mint-600 to-mint-700" },
  { number: "108", title: "Ambulance (State)", sub: "State emergency ambulance — confirm availability in your state", cls: "from-mint-500 to-mint-600" },
  { number: "1077", title: "Disaster Assistance", sub: "Disaster management helpline", cls: "from-amber-500 to-orange-600" },
  { number: "181", title: "Women Helpline", sub: "Women in distress — 24×7", cls: "from-pink-600 to-rose-700" },
  { number: "14567", title: "Childline", sub: "Children in need of care & protection", cls: "from-sky-600 to-blue-700" },
  { number: "1950", title: "Voter Helpline", sub: "Election Commission voter services", cls: "from-indigo-600 to-primary-800" }
];

export default function EmergencyPage() {
  return (
    <>
      <PageHero
        eyebrow="Emergency Services"
        title="Fast access when it matters"
        description="National helplines from authoritative government sources. In any emergency, call 112 first. Keep this page simple — no clutter, no waiting."
      />
      <section className="section-pad pt-10">
        <div className="container-civic">
          <Reveal>
            <a
              href="tel:112"
              className="group mb-8 flex items-center justify-between gap-6 rounded-3xl bg-gradient-to-r from-red-600 to-red-700 p-7 text-white shadow-card-hover transition-transform duration-300 hover:scale-[1.01] sm:p-9"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-white/70">In an emergency</p>
                <p className="mt-1 font-display text-5xl font-extrabold sm:text-6xl">112</p>
                <p className="mt-2 text-sm text-white/85">All-in-one emergency number — police, fire, medical and disaster.</p>
              </div>
              <span className="flex h-16 w-16 shrink-0 animate-pulse items-center justify-center rounded-full bg-white/20 transition-transform duration-300 group-hover:scale-110" aria-hidden>
                <Phone className="h-8 w-8" />
              </span>
            </a>
          </Reveal>

          <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" gap={0.06}>
            {HELP_LINES.map((h) => (
              <StaggerItem key={h.number}>
                <a
                  href={`tel:${h.number}`}
                  className={`group flex items-center gap-4 rounded-2xl bg-gradient-to-br ${h.cls} p-5 text-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover`}
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur transition-transform duration-300 group-hover:scale-110">
                    <Phone className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-2xl font-extrabold leading-none">{h.number}</span>
                    <span className="mt-1 block text-sm font-bold">{h.title}</span>
                    <span className="block truncate text-xs text-white/70">{h.sub}</span>
                  </span>
                </a>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-10">
            <div className="flex items-start gap-3 rounded-2xl border border-mint-200 bg-mint-50/60 p-5">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-mint-600" aria-hidden />
              <p className="text-sm leading-relaxed text-navy-700">
                <strong className="font-semibold">These numbers come from authoritative government sources</strong> —
                the National Portal of India and central/state departments. State-specific services (such as 108
                ambulance) can vary: confirm availability in your state through official channels. CivicFind is not a
                government service and cannot dispatch emergency response.
              </p>
            </div>
          </Reveal>

          <Reveal className="mt-8">
            <div className="max-w-2xl">
              <Disclaimer />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
