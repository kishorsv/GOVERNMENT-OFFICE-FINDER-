"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export interface A11yState {
  reducedMotion: boolean;
  highContrast: boolean;
  largeText: boolean;
  simpleLanguage: boolean;
  toggle: (key: keyof Omit<A11yState, "toggle">) => void;
}

const A11yContext = createContext<A11yState>({
  reducedMotion: false,
  highContrast: false,
  largeText: false,
  simpleLanguage: false,
  toggle: () => {}
});

const CLASS_MAP: Record<keyof Omit<A11yState, "toggle">, string> = {
  reducedMotion: "civic-reduced-motion",
  highContrast: "civic-high-contrast",
  largeText: "civic-large-text",
  simpleLanguage: "civic-simple-lang"
};

function prefersReduced() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [simpleLanguage, setSimpleLanguage] = useState(false);

  // Honour the OS-level reduced-motion preference automatically.
  useEffect(() => {
    setReducedMotion(prefersReduced());
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("civic-reduced-motion", reducedMotion);
    root.classList.toggle("civic-high-contrast", highContrast);
    root.classList.toggle("civic-large-text", largeText);
    root.classList.toggle("civic-simple-lang", simpleLanguage);
  }, [reducedMotion, highContrast, largeText, simpleLanguage]);

  const toggle = useCallback((key: keyof Omit<A11yState, "toggle">) => {
    if (key === "reducedMotion") setReducedMotion((v) => !v);
    if (key === "highContrast") setHighContrast((v) => !v);
    if (key === "largeText") setLargeText((v) => !v);
    if (key === "simpleLanguage") setSimpleLanguage((v) => !v);
  }, []);

  const value = useMemo(
    () => ({ reducedMotion, highContrast, largeText, simpleLanguage, toggle }),
    [reducedMotion, highContrast, largeText, simpleLanguage, toggle]
  );

  return <A11yContext.Provider value={value}>{children}</A11yContext.Provider>;
}

export function useAccessibility() {
  return useContext(A11yContext);
}

export { CLASS_MAP };
