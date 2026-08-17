"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Accessibility, Contrast, Moon, TextCursorInput, Type } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useAccessibility } from "@/lib/accessibility";
import { useI18n } from "@/lib/i18n";

const TOGGLES = [
  { key: "reducedMotion" as const, labelKey: "access.reducedMotion", Icon: Moon },
  { key: "highContrast" as const, labelKey: "access.highContrast", Icon: Contrast },
  { key: "largeText" as const, labelKey: "access.largeText", Icon: Type },
  { key: "simpleLanguage" as const, labelKey: "access.simpleLanguage", Icon: TextCursorInput }
];

export function AccessibilityPanel({ dark = false }: { dark?: boolean }) {
  const { reducedMotion, highContrast, largeText, simpleLanguage, toggle } = useAccessibility();
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const state = { reducedMotion, highContrast, largeText, simpleLanguage };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
          dark ? "text-white/80 hover:bg-white/10" : "text-navy-700 hover:bg-navy-50"
        }`}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label="Accessibility settings"
      >
        <Accessibility className="h-4 w-4" aria-hidden />
        <span className="hidden lg:inline">{t("access.title")}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label={t("access.title")}
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 z-[600] mt-2 w-72 overflow-hidden rounded-2xl border border-navy-900/10 bg-white p-4 shadow-modal"
          >
            <h3 className="flex items-center gap-2 text-sm font-bold text-navy-900">
              <Accessibility className="h-4 w-4 text-primary-600" aria-hidden /> {t("access.title")}
            </h3>
            <div className="mt-3 space-y-2">
              {TOGGLES.map(({ key, labelKey, Icon }) => (
                <button
                  key={key}
                  role="switch"
                  aria-checked={state[key]}
                  onClick={() => toggle(key)}
                  className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-navy-50"
                >
                  <span className="flex items-center gap-2.5 text-[13px] font-semibold text-navy-800">
                    <Icon className="h-4 w-4 text-navy-500" aria-hidden /> {t(labelKey)}
                  </span>
                  <span className={`relative h-6 w-11 rounded-full transition-colors duration-300 ${state[key] ? "bg-primary-600" : "bg-navy-200"}`}>
                    <span
                      className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all duration-300 ${state[key] ? "left-[22px]" : "left-0.5"}`}
                    />
                  </span>
                </button>
              ))}
            </div>
            <p className="mt-3 border-t border-navy-900/6 pt-3 text-[11px] leading-relaxed text-navy-500">
              Keyboard: use Tab to navigate, Enter to activate, Esc to close panels. Reduced motion also follows your
              system preference automatically.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
