import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { UPDATES } from "@/data/updates";
import { SectionHeading } from "../ui/SectionHeading";
import { Stagger, StaggerItem } from "../ui/Reveal";
import { UpdateCard } from "../cards/UpdateCard";

export function UpdatesSection() {
  return (
    <section className="section-pad bg-white" aria-labelledby="updates">
      <div className="container-civic">
        <SectionHeading
          eyebrow="Government Updates"
          title="Stay current with official changes"
          description="Service updates, office changes, public notices and deadlines — every item linked to its official source with a last-verified date."
        />
        <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {UPDATES.slice(0, 6).map((u) => (
            <StaggerItem key={u.id}>
              <UpdateCard update={u} />
            </StaggerItem>
          ))}
        </Stagger>
        <div className="mt-10 text-center">
          <Link href="/updates" className="btn-secondary">
            View all updates <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
