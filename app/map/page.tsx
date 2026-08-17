import type { Metadata } from "next";
import { FindOfficesClient } from "@/components/offices/FindOfficesClient";

export const metadata: Metadata = {
  title: "Interactive Map — Government Offices",
  description:
    "Explore government offices on an interactive map. Use your location or search by city, district or PIN code to find nearby offices with distance and verification status."
};

export default function MapPage({ searchParams }: { searchParams: { q?: string; category?: string } }) {
  return <FindOfficesClient initialQ={searchParams.q ?? ""} initialCategory={searchParams.category ?? ""} />;
}
