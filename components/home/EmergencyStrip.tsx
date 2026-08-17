import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { Stagger, StaggerItem } from "../ui/Reveal";

const EMERGENCY = [
  { emoji: "🚑", title: "Medical", number: "102 / 108", sub: "Ambulance & medical emergency" },
  { emoji: "🚓", title: "Police", number: "100", sub: "Police emergency" },
  { emoji: "🚒", title: "Fire", number: "101", sub: "Fire & rescue" },
  { emoji: "🌪️", title: "Disaster", number: "1077", sub: "Disaster assistance" }
];

export function EmergencyStrip() {
  return (
    <section className="section-pad !py-14 bg-white" aria-labelledby="emergency">
      <div className="container-civic">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            eyebrow="Emergency Services"
            title="Fast access in an emergency"
            description="National helplines from authoritative government sources. In any emergency, call 112 first."
            className="mb-0"
          />
          <Link href="/emergency" className="btn-primary shrink-0">
            Emergency page <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <Stagger className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4" gap={0.07}>
          {EMERGENCY.map((e) => (
            <StaggerItem key={e.title}>
              <Link href="/emergency" className="group flex items-center gap-4 rounded-2xl border border-navy-900/8 bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:bg-white hover:shadow-card-hover">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-2xl shadow-card transition-transform duration-300 group-hover:scale-110" aria-hidden>
                  {e.emoji}
                </span>
                <span>
                  <span className="block font-display text-2xl font-extrabold text-navy-900">{e.number}</span>
                  <span className="block text-xs font-bold text-navy-700">{e.title}</span>
                  <span className="block text-[11px] text-navy-500">{e.sub}</span>
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
        <p className="mt-4 text-[11px] text-navy-400">
          Helplines per National Portal of India. Availability of 108 varies by state — confirm locally.
        </p>
      </div>
    </section>
  );
}
