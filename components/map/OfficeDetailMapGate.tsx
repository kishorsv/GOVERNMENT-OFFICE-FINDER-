"use client";

import dynamic from "next/dynamic";
import type { Office } from "@/data/types";

const OfficeDetailMap = dynamic(() => import("./OfficeDetailMap").then((m) => m.OfficeDetailMap), {
  ssr: false,
  loading: () => <div className="skeleton h-[280px] w-full rounded-2xl" />
});

export function OfficeDetailMapGate({ office }: { office: Office }) {
  return <OfficeDetailMap office={office} />;
}
