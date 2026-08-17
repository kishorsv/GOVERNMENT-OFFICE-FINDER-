import type { Office } from "@/data/types";

export interface VerificationOverride {
  status: Office["verification"]["status"];
  lastVerified: string;
  sourceId?: string;
}

/**
 * In-memory runtime state (no file system). The JSON store hydrates this on
 * the server; client bundles see an empty state, so runtime-added offices are
 * served through API/server-rendered routes. This module must stay fs-free.
 */
export const runtimeState: {
  customOffices: Office[];
  archivedOffices: string[];
  verificationOverrides: Record<string, VerificationOverride>;
} = {
  customOffices: [],
  archivedOffices: [],
  verificationOverrides: {}
};
