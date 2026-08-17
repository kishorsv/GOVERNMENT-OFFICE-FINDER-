"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Languages } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LOCALES, useI18n } from "@/lib/i18n";

export function LanguageSelector({ dark = false }: { dark?: boolean }) {
  const { locale, setLocale } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = LOCALES.find((l) => l.code === locale)!;

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
          dark ? "text-white/80 hover:bg-white/10" : "text-navy-700 hover:bg-navy-50"
        }`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select language"
      >
        <Languages className="h-4 w-4" aria-hidden />
        {current.native}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label="Languages"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 z-[600] mt-2 w-52 overflow-hidden rounded-2xl border border-navy-900/10 bg-white p-1.5 shadow-modal"
          >
            {LOCALES.map((l) => (
              <li key={l.code}>
                <button
                  role="option"
                  aria-selected={locale === l.code}
                  onClick={() => {
                    setLocale(l.code);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm ${
                    locale === l.code ? "bg-primary-50 font-bold text-primary-700" : "text-navy-700 hover:bg-navy-50"
                  }`}
                >
                  <span>
                    <span className="block font-semibold">{l.native}</span>
                    <span className="block text-[11px] font-normal text-navy-500">{l.label}</span>
                  </span>
                  {locale === l.code && <Check className="h-4 w-4" aria-hidden />}
                </button>
              </li>
            ))}
            <li className="mt-1 border-t border-navy-900/6 px-3 pb-1 pt-2 text-[10px] leading-relaxed text-navy-400">
              Tamil, Telugu, Marathi & more coming soon. Official documents always link to the authoritative source.
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
