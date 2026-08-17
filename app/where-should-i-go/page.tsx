import type { Metadata } from "next";
import { Suspense } from "react";
import { WhereGoInner } from "@/components/wherego/WhereGoInner";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Where Should I Go?",
  description:
    "Describe what you need in plain language and find the recommended government service, the department, the likely office type and the nearest offices."
};

export default function WhereShouldIGoPage() {
  return (
    <>
      <PageHero
        eyebrow="Where Should I Go?"
        title="Tell us what you need. We'll tell you where to go."
        description="Describe your problem in plain language. CivicFind identifies the service, the department, the likely office type and the nearest offices — with sources and directions."
      />
      <section className="section-pad pt-10">
        <div className="container-civic">
          <Suspense fallback={null}>
            <WhereGoInner />
          </Suspense>
        </div>
      </section>
    </>
  );
}
