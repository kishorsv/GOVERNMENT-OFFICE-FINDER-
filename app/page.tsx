import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { PopularServices } from "@/components/home/PopularServices";
import { MapPreview } from "@/components/home/MapPreview";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { HowItWorks } from "@/components/home/HowItWorks";
import { AiSection } from "@/components/home/AiSection";
import { WhereGoSection } from "@/components/home/WhereGoSection";
import { UpdatesSection } from "@/components/home/UpdatesSection";
import { EmergencyStrip } from "@/components/home/EmergencyStrip";
import { TrustSection } from "@/components/home/TrustSection";
import { FaqSection } from "@/components/home/FaqSection";

export const metadata: Metadata = {
  title: "CivicFind — Find the Right Government Service. Find the Right Office.",
  description:
    "Discover government offices, services, departments and public facilities near you — with clear information, intelligent search and trusted official sources."
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <PopularServices />
      <MapPreview />
      <CategoryGrid />
      <HowItWorks />
      <AiSection />
      <WhereGoSection />
      <UpdatesSection />
      <EmergencyStrip />
      <TrustSection />
      <FaqSection />
    </>
  );
}
