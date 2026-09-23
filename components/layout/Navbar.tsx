"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Heart, LayoutDashboard, Menu, ShieldAlert, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "../brand/Logo";
import { AccessibilityPanel } from "./AccessibilityPanel";
import { LanguageSelector } from "./LanguageSelector";
import { useI18n } from "@/lib/i18n";

const NAV = [
  { href: "/offices", key: "nav.offices" },
  { href: "/services", key: "nav.services" },
  { href: "/departments", key: "nav.departments" },
  { href: "/updates", key: "nav.updates" },
  { href: "/emergency", key: "nav.emergency" }
];

export function Navbar({ signedIn }: { signedIn?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const { t } = useI18n();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isDark = pathname === "/" && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[500] transition-all duration-500 ${
        scrolled || mobileOpen || !isDark
          ? "border-b border-navy-900/8 bg-white/90 shadow-sm backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      {/* trust strip */}
      <div className={`hidden items-center justify-center gap-2 px-4 py-1.5 text-[11px] font-medium sm:flex ${isDark ? "bg-navy-950/60 text-white/70 backdrop-blur" : "bg-navy-950 text-white/70"}`}>
        <ShieldAlert className="h-3 w-3 text-amber-400" aria-hidden />
        Independent civic-information platform — always verify through official sources.
      </div>

      <nav className="container-civic flex items-center justify-between gap-4 py-3" aria-label="Main navigation">
        <Logo dark={isDark} />

        <div className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-xl px-3.5 py-2 text-[13px] font-semibold transition-colors ${
                pathname === item.href
                  ? isDark
                    ? "bg-white/10 text-white"
                    : "bg-primary-50 text-primary-700"
                  : isDark
                    ? "text-white/75 hover:bg-white/10 hover:text-white"
                    : "text-navy-700 hover:bg-navy-50"
              }`}
            >
              {t(item.key)}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <LanguageSelector dark={isDark} />
          <AccessibilityPanel dark={isDark} />
          <Link
            href={signedIn ? "/dashboard" : "/dashboard"}
            className={`hidden items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors xl:inline-flex ${
              isDark ? "text-white/80 hover:bg-white/10" : "text-navy-700 hover:bg-navy-50"
            }`}
          >
            <Heart className="h-4 w-4" aria-hidden /> {t("nav.dashboard")}
          </Link>
          <Link href="/ai" className="btn-primary hidden !py-2 text-xs md:inline-flex">
            <Sparkles className="h-4 w-4" aria-hidden /> CivicPulse AI
          </Link>
          <button
            className={`rounded-xl p-2.5 lg:hidden ${isDark ? "text-white hover:bg-white/10" : "text-navy-800 hover:bg-navy-50"}`}
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reduce ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-navy-900/8 bg-white lg:hidden"
          >
            <div className="container-civic flex flex-col gap-1 py-4">
              {[...NAV, { href: "/ai", key: "nav.assistant" }].map((item) => (
                <Link key={item.href} href={item.href} className="rounded-xl px-4 py-3 text-sm font-semibold text-navy-800 hover:bg-primary-50">
                  {t(item.key)}
                </Link>
              ))}
              <Link href="/dashboard" className="mt-1 flex items-center gap-2 rounded-xl border border-navy-900/10 px-4 py-3 text-sm font-semibold text-navy-800 hover:bg-navy-50">
                <LayoutDashboard className="h-4 w-4 text-primary-600" aria-hidden /> {t("nav.dashboard")}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
