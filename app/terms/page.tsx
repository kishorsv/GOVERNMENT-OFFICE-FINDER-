import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "CivicFind terms of use — an independent information platform, not a government service."
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Use"
        description="Straightforward terms for an information platform that never processes applications and never claims official status."
      />
      <div className="section-pad pt-12">
        <div className="container-civic max-w-3xl space-y-6">
          {[
            {
              title: "1. An information platform, not a government service",
              body: "CivicFind is an independent civic-information platform. It is not a government website and does not process applications, registrations, payments or applications-status queries. All applications must be made through the relevant official government website."
            },
            {
              title: "2. No guarantees",
              body: "Information on CivicFind is provided “as is” for general guidance. Government services, eligibility rules, documents and office details change frequently. Always confirm details through the official source shown on each record before visiting an office or applying."
            },
            {
              title: "3. Verification status is a signal, not a certification",
              body: "A “Verified” badge means the record was checked against an official source on the last-verified date. Records change; CivicFind is not liable for decisions made based on platform content. Use the Report Incorrect Information tool to help us fix errors."
            },
            {
              title: "4. No emergency or legal advice",
              body: "For emergencies call 112 or the applicable helpline — never rely on the platform for emergency response. Nothing on CivicFind constitutes legal, financial or eligibility advice."
            },
            {
              title: "5. Account & conduct",
              body: "Accounts are optional. Do not submit false reports, attempt to bypass security, or misuse the platform. CivicFind may suspend accounts that violate these terms."
            },
            {
              title: "6. Liability",
              body: "To the maximum extent permitted by law, CivicFind is not liable for any loss arising from use of the platform or reliance on its content. Third-party sites and helplines are outside our control."
            },
            {
              title: "7. Changes",
              body: "These terms may be updated; continued use after changes constitutes acceptance. This is a demonstration build — the most recent terms always apply."
            }
          ].map((s, i) => (
            <Reveal key={s.title} delay={Math.min(i * 0.04, 0.25)}>
              <div className="card-civic p-6">
                <h2 className="text-base font-bold text-navy-900">{s.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
