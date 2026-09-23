import type { Metadata } from "next";
import { CivicChat } from "@/components/ai/CivicChat";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "CivicPulse AI Assistant",
  description:
    "Ask CivicPulse AI about government services and offices in plain language. Grounded in verified databases with document checklists, real-time status, and official portal citations."
};

export default function AiPage() {
  return (
    <>
      <PageHero
        eyebrow="CivicPulse AI"
        title="Real-Time Civic Intelligence Assistant"
        description="Ask in plain language — services, problems, documents, departments or offices. CivicPulse AI understands your intent, verifies requirements, provides document checklists, and always cites authoritative government sources."
      />
      <section className="section-pad pt-10">
        <div className="container-civic grid gap-8 lg:grid-cols-[1fr_340px]">
          <Reveal>
            <CivicChat embedded />
          </Reveal>
          <aside className="space-y-5">
            <Reveal delay={0.1}>
              <div className="card-civic p-5">
                <h2 className="text-sm font-bold text-navy-900">What CivicPulse AI can do</h2>
                <ul className="mt-3 space-y-2.5 text-[13px] text-navy-700">
                  {[
                    "Identify responsible service and department for your problem",
                    "Assemble official document checklists and pre-visit steps",
                    "Find nearby offices with distance and real-time status",
                    "Highlight local disruptions, weather alerts and accessibility",
                    "Link directly to verified official government sources"
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mint-500" aria-hidden />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="card-civic p-5">
                <h2 className="text-sm font-bold text-navy-900">What Civic AI will never do</h2>
                <ul className="mt-3 space-y-2.5 text-[13px] text-navy-700">
                  {[
                    "Invent offices, addresses, numbers or schemes",
                    "Guarantee eligibility or approval",
                    "Pretend to be a government officer",
                    "Fabricate application status"
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" aria-hidden />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="card-civic p-5">
                <h2 className="text-sm font-bold text-navy-900">How answers are grounded</h2>
                <p className="mt-2 text-[13px] leading-relaxed text-navy-600">
                  Civic AI uses a retrieval architecture: your question is classified, rewritten, and matched against
                  the verified CivicFind knowledge base and office database. Responses are generated from retrieved
                  records — never from guesswork — and every source is displayed.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.25}>
              <Disclaimer compact />
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
