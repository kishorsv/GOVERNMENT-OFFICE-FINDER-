"use client";

import { usePathname } from "next/navigation";
import { Footer } from "./Footer";

const HIDDEN = ["/offices", "/map", "/admin", "/dashboard", "/ai"];

export function FooterGate() {
  const pathname = usePathname();
  if (HIDDEN.some((p) => pathname.startsWith(p))) return null;
  return <Footer />;
}
