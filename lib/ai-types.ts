import type { Office, Service } from "@/data/types";
import type { Ranked } from "./search";

export interface AiSourceRef {
  label: string;
  url: string;
  lastVerified?: string;
}

export interface AiBlock {
  kind: "text" | "service" | "offices" | "source" | "notice";
  text?: string;
  service?: Service;
  offices?: Ranked<Office>[];
  sources?: AiSourceRef[];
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
