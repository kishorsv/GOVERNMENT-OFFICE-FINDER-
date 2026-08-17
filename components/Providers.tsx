"use client";

import type { ReactNode } from "react";
import { I18nProvider } from "@/lib/i18n";
import { AccessibilityProvider } from "@/lib/accessibility";
import { ToastProvider } from "./ui/Toast";
import { SavedProvider } from "@/lib/useSaved";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AccessibilityProvider>
      <I18nProvider>
        <ToastProvider>
          <SavedProvider>{children}</SavedProvider>
        </ToastProvider>
      </I18nProvider>
    </AccessibilityProvider>
  );
}
