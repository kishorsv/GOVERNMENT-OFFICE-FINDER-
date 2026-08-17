import type { Metadata } from "next";
import { DashboardClient } from "@/components/dashboard/DashboardClient";

export const metadata: Metadata = {
  title: "My CivicFind",
  description: "Save offices and services, review recent searches and see recommended services in your personal CivicFind dashboard."
};

export default function DashboardPage() {
  return <DashboardClient />;
}
