import { BadgeCheck, CircleDashed, Clock3, ShieldCheck } from "lucide-react";
import { OFFICES } from "@/data/offices";
import { Counter, Reveal, Stagger, StaggerItem } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function TrustSection() {
  const verified = OFFICES.filter((o) => o.verification.status === "verified").length;
  const review = OFFICES.filter((o) => o.verification.status === "needs_review").length;
  const unverified = OFFICES.filter((o) => o.verification.status === "unverified").length;

  return (
    <section className="section-pad" aria-labelledby="trust">
      <div className="container-civic">
        <SectionHeading
          eyebrow="Trust & Verification"
          title="Government information, intelligently connected — never fabricated"
          description="Every office and service record carries a verification status, a source, and a last-verified date. Verified records rank first. You can always report incorrect information."
        />

        <Stagger className="grid gap-5 sm:grid-cols-3">
          {[
            { Icon: BadgeCheck, count: verified, label: "Verified records", cls: "text-mint-600 bg-mint-50", note: "Checked against an official source" },
            { Icon: Clock3, count: review, label: "Needs review", cls: "text-amber-600 bg-amber-50", note: "Awaiting re-verification" },
            { Icon: CircleDashed, count: unverified, label: "Unverified", cls: "text-navy-500 bg-navy-50", note: "Listed but not yet sourced" }
          ].map(({ Icon, count, label, cls, note }) => (
            <StaggerItem key={label}>
              <div className="card-civic h-full p-6 text-center">
                <span className={`mx-auto flex h-12 w-12 items-center justify-center rounded-2xl ${cls}`}>
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <p className="mt-4 font-display text-4xl font-extrabold text-navy-900">
                  <Counter to={count} />
                </p>
                <p className="mt-1 text-sm font-bold text-navy-800">{label}</p>
                <p className="mt-1 text-xs text-navy-500">{note}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-10" delay={0.15}>
          <div className="rounded-3xl border border-primary-200/60 bg-gradient-to-br from-primary-50 to-white p-6 sm:p-8">
            <div className="grid items-center gap-6 sm:grid-cols-[auto_1fr_auto]">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-600 text-white shadow-glow">
                <ShieldCheck className="h-7 w-7" aria-hidden />
              </span>
              <div>
                <h3 className="text-lg font-bold text-navy-900">Sources are shown, always</h3>
                <p className="mt-1 text-sm leading-relaxed text-navy-600">
                  Records link to official portals such as the National Portal of India, state e-governance portals
                  (Seva Sindhu), the Transport Department and the Election Commission. CivicFind is not a government
                  website and never claims to be one.
                </p>
              </div>
              <a href="/about" className="btn-secondary whitespace-nowrap">
                Learn how we verify
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
