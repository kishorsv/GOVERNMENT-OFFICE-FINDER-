import { OFFICES } from "@/data/offices";
import { runtimeState } from "./runtime-cache";
import type { Office } from "@/data/types";

/**
 * The full office list = curated static dataset + records added through the
 * admin console, minus archived records, with verification overrides applied.
 * Used by search and admin so runtime changes take effect across the app.
 */
export function allOffices(): Office[] {
  const { customOffices, archivedOffices, verificationOverrides } = runtimeState;
  const archived = new Set(archivedOffices);
  const list = [...OFFICES, ...customOffices].filter((o) => !archived.has(o.id));
  return list.map((o) => {
    const ov = verificationOverrides[o.id];
    if (!ov) return o;
    return {
      ...o,
      verification: {
        ...o.verification,
        status: ov.status,
        lastVerified: ov.lastVerified,
        sourceId: ov.sourceId ?? o.verification.sourceId
      }
    };
  });
}

/** Same as allOffices but preserves archive flags for the admin console. */
export function allOfficesWithFlags(): Office[] {
  const { customOffices, archivedOffices, verificationOverrides } = runtimeState;
  const archived = new Set(archivedOffices);
  const list = [...OFFICES, ...customOffices].map((o) => ({ ...o, archivedFlag: archived.has(o.id) }));
  return list.map((o) => {
    const ov = verificationOverrides[o.id];
    if (!ov) return o;
    return {
      ...o,
      verification: {
        ...o.verification,
        status: ov.status,
        lastVerified: ov.lastVerified,
        sourceId: ov.sourceId ?? o.verification.sourceId
      }
    };
  });
}

export function officeById(id: string): Office | undefined {
  return allOffices().find((o) => o.id === id);
}
