"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useToast } from "@/components/ui/Toast";

interface SavedCtx {
  signedIn: boolean | null;
  savedOffices: Set<string>;
  savedServices: Set<string>;
  toggle: (kind: "office" | "service", id: string) => Promise<boolean>;
  refresh: () => Promise<void>;
}

const Ctx = createContext<SavedCtx>({
  signedIn: null,
  savedOffices: new Set(),
  savedServices: new Set(),
  toggle: async () => false,
  refresh: async () => {}
});

export function SavedProvider({ children }: { children: ReactNode }) {
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [savedOffices, setSavedOffices] = useState<Set<string>>(new Set());
  const [savedServices, setSavedServices] = useState<Set<string>>(new Set());
  const { toast } = useToast();

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me");
      const data = await res.json();
      setSignedIn(!!data.user);
      if (data.user) {
        const saved = await fetch("/api/me/saved");
        const s = await saved.json();
        if (s.user) {
          setSavedOffices(new Set(s.user.savedOffices ?? []));
          setSavedServices(new Set(s.user.savedServices ?? []));
        }
      }
    } catch {
      setSignedIn(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const toggle = useCallback(
    async (kind: "office" | "service", id: string) => {
      const me = await fetch("/api/auth/me");
      const meData = await me.json();
      if (!meData.user) {
        toast("info", "Sign in to My CivicFind to save items.");
        return false;
      }
      const res = await fetch("/api/me/saved", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, id })
      });
      if (!res.ok) {
        toast("error", "Couldn't update saved items.");
        return false;
      }
      const data = await res.json();
      const setter = kind === "office" ? setSavedOffices : setSavedServices;
      setter((prev) => {
        const next = new Set(prev);
        if (data.saved) next.add(id);
        else next.delete(id);
        return next;
      });
      toast("success", data.saved ? "Saved to My CivicFind." : "Removed from My CivicFind.");
      return data.saved as boolean;
    },
    [toast]
  );

  const value = useMemo(
    () => ({ signedIn, savedOffices, savedServices, toggle, refresh }),
    [signedIn, savedOffices, savedServices, toggle, refresh]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSaved() {
  return useContext(Ctx);
}
