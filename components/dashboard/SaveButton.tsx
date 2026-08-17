"use client";

import { Bookmark, BookmarkCheck } from "lucide-react";
import { useSaved } from "@/lib/useSaved";

export function SaveButton({ kind, id, label = "Save" }: { kind: "office" | "service"; id: string; label?: string }) {
  const { savedOffices, savedServices, toggle } = useSaved();
  const saved = kind === "office" ? savedOffices.has(id) : savedServices.has(id);

  return (
    <button
      onClick={() => toggle(kind, id)}
      className={`btn-secondary !py-2.5 text-xs ${saved ? "!border-mint-300 !bg-mint-50 !text-mint-700" : ""}`}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${label} from saved items` : `Save ${label}`}
    >
      {saved ? <BookmarkCheck className="h-4 w-4" aria-hidden /> : <Bookmark className="h-4 w-4" aria-hidden />}
      {saved ? "Saved" : label}
    </button>
  );
}
