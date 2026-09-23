import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { FooterGate } from "@/components/layout/FooterGate";
import { MobileNav } from "@/components/layout/MobileNav";
import { FloatingAiButton } from "@/components/layout/FloatingAiButton";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://civicfind.example.com"),
  title: {
    default: "CivicPulse AI — Government Office Finder 2.0 | Find Services & Verified Offices",
    template: "%s · CivicPulse AI"
  },
  description:
    "CivicPulse AI (Government Office Finder 2.0) is a real-time civic intelligence platform to discover government services, eligible offices, document checklists, live counter status, and authoritative government sources.",
  keywords: ["government services India", "government offices", "RTO", "certificates", "civic services", "CivicPulse", "CivicFind"],
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    siteName: "CivicPulse AI",
    title: "CivicPulse AI — Government Office Finder 2.0",
    description:
      "Discover government offices, services, departments and public facilities near you with document checklists, real-time status, and verified official portals."
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/icon.svg"
  }
};

export const viewport: Viewport = {
  themeColor: "#0A1630",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[2000] focus:rounded-xl focus:bg-primary-600 focus:px-4 focus:py-2 focus:text-white"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <FooterGate />
          <MobileNav />
          <FloatingAiButton />
        </Providers>
      </body>
    </html>
  );
}
