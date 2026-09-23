import type { Office, Service } from "@/data/types";
import type { Ranked } from "./search";
import type { DocumentChecklist } from "./service-intelligence";

export interface AiSourceRef {
  label: string;
  url: string;
  lastVerified?: string;
}

export interface AiBlock {
  kind: "text" | "service" | "offices" | "source" | "notice" | "checklist" | "status";
  text?: string;
  service?: Service;
  offices?: Ranked<Office>[];
  sources?: AiSourceRef[];
  checklist?: DocumentChecklist;
  statusAlert?: string;
}

export interface AiResponse {
  id: string;
  blocks: AiBlock[];
  intent: string;
  sources: AiSourceRef[];
  grounded: boolean;
  /** Which engine produced the wording: the local retrieval engine or an optional LLM polish. */
  provider: "local" | "llm";
}

export const AI_DISCLAIMER =
  "Requirements and procedures can change. Please confirm the latest information through the official source before visiting or applying.";
