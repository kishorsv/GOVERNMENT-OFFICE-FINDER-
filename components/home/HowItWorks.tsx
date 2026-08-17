"use client";

import { Search, MapPin, Compass, ClipboardCheck } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { useI18n } from "@/lib/i18n";

const STEPS = [
  {
    Icon: Search,
    title: "Search",
    body: "Tell us what you need — a service, a problem, or an office. Natural language works.",
    example: "“I need an income certificate.”"
  },
  {
    Icon: Compass,
    title: "Discover",
    body: "We identify the service, the department and the office type that handles it.",
    example: "Revenue Department → Taluk Office"
  },
  {
    Icon: MapPin,
    title: "Locate",
    body: "Find nearby government offices with distance, verification status and directions.",
    example: "3 offices within 10 km"
  },
  {
    Icon: ClipboardCheck,
    title: "Act",
    body: "Review documents and process steps, then continue through the official channel.",
    example: "Apply on Seva Sindhu → official source"
  }
];

export function HowItWorks() {
  const { t } = useI18n();
  return (
    <section className="section-pad bg-navy-950 text-white" aria-labelledby="how-it-works">
      <div className="container-civic">
        <SectionHeading
          eyebrow="How CivicFind Works"
          title="From question to the right office, in four steps"
          description="A guided journey that turns a simple question into a sourced, actionable answer."
        />
        <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-4" gap={0.12}>
          {STEPS.map(({ Icon, title, body, example }, i) => (
            <StaggerItem key={title}>
              <div className="group relative h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-all duration-300 hover:border-primary-400/40 hover:bg-white/[0.07]">
                <span className="absolute right-5 top-4 font-display text-4xl font-extrabold text-white/10 transition-colors duration-300 group-hover:text-primary-400/30">
                  0{i + 1}
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-primary-800 text-white shadow-glow">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{body}</p>
                <p className="mt-4 rounded-xl border border-white/10 bg-navy-950/60 px-3.5 py-2.5 text-xs font-medium text-primary-200">
                  {example}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-12 text-center" delay={0.2}>
          <p className="text-sm text-white/50">
            {t("disclaimer")}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
