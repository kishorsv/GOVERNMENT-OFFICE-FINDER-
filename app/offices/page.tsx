import type { Metadata } from "next";
import { FindOfficesClient } from "@/components/offices/FindOfficesClient";

export const metadata: Metadata = {
  title: "Find Government Offices Near You",
  description:
    "Search government offices in India — RTOs, police stations, hospitals, taluk offices and more. Filter by category, state and district, see verification status and get directions."
};

export default function FindOfficesPage({
  searchParams
}: {
  searchParams: { q?: string; category?: string; nearby?: string };
}) {
  return (
    <FindOfficesClient
      initialQ={searchParams.q ?? ""}
      initialCategory={searchParams.category ?? ""}
      nearby={searchParams.nearby === "1"}
    />
  );
}
