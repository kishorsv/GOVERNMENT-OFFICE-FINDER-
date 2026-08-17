import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { POPULAR_SERVICE_IDS, getService } from "@/data/services";
import { SectionHeading } from "../ui/SectionHeading";
import { Stagger, StaggerItem } from "../ui/Reveal";
import { ServiceCard } from "../cards/ServiceCard";

export function PopularServices() {
  const services = POPULAR_SERVICE_IDS.map(getService).filter(Boolean);
  return (
    <section className="section-pad" aria-labelledby="popular-services">
      <div className="container-civic">
        <SectionHeading
          eyebrow="Popular Services"
          title="Start with the services citizens need most"
          description="Certificates, licences, pensions and records — each service card links to the department, the documents typically required and the official source."
        />
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <StaggerItem key={s!.id}>
              <ServiceCard service={s!} index={i} />
            </StaggerItem>
          ))}
        </Stagger>
        <div className="mt-10 text-center">
          <Link href="/services" className="btn-secondary">
            Explore all services <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
