import { KNOWLEDGE } from "@/data/knowledge";
import { SERVICES, getService } from "@/data/services";
import { DEPARTMENTS, getDepartment } from "@/data/departments";
import { OFFICES } from "@/data/offices";
import { getSource } from "@/data/sources";
import { classifyIntent, matchService, searchOffices, type Ranked } from "./search";
import type { Office, Service } from "@/data/types";
import { AI_DISCLAIMER, type AiBlock, type AiResponse, type AiSourceRef } from "./ai-types";

export type { AiBlock, AiResponse, AiSourceRef } from "./ai-types";
export { AI_DISCLAIMER } from "./ai-types";

const DISCLAIMER = AI_DISCLAIMER;

function buildResponse(blocks: AiBlock[], intent: string, provider: "local" | "llm" = "local"): AiResponse {
  const sources: AiSourceRef[] = [];
  for (const b of blocks) {
    if (b.sources) for (const s of b.sources) if (!sources.some((x) => x.url === s.url)) sources.push(s);
    if (b.service?.sourceUrl) {
      const src = getSource(b.service.sourceId);
      sources.push({
        label: src?.name ?? "Official source",
        url: b.service.sourceUrl,
        lastVerified: b.service.lastVerified
      });
    }
  }
  return {
    id: crypto.randomUUID?.() ?? Math.random().toString(36).slice(2),
    blocks,
    intent,
    sources,
    grounded: blocks.some((b) => b.kind === "source" || b.sources?.length),
    provider
  };
}

/** Tokenize with stopwords — shared with search. */
function tokenizeSafe(q: string): string[] {
  return q.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter((t) => t.length > 2);
}

export function generateAiResponse(q: string, lat?: number | null, lng?: number | null): AiResponse {
  const raw = q.trim();
  const lower = raw.toLowerCase();
  const intent = classifyIntent(raw);

  // 1. Identity / disclaimer questions
  if (/(is civicfind|civicpulse|are you|who are you|official website|government website|is this official)/.test(lower)) {
    return buildResponse(
      [
        {
          kind: "text",
          text: "I'm **CivicPulse AI** — an intelligent civic assistant inside Government Office Finder India. I help you find eligible government offices, check document checklists, and review verified real-time status — always linked to official government portals."
        },
        { kind: "source", sources: [{ label: "National Portal of India", url: "https://www.india.gov.in" }] }
      ],
      "identity"
    );
  }

  // 2. Emergency intent
  if (/(emergency|urgent|accident|fire right now|ambulance now)/.test(lower)) {
    return buildResponse(
      [
        {
          kind: "text",
          text: "For any emergency, call **112** (all-in-one emergency number). Other helplines: Police **100**, Fire **101**, Ambulance **102/108**."
        },
        {
          kind: "offices",
          offices: searchOffices({ q: "hospital police fire", lat, lng, radiusKm: 15, limit: 4 })
        },
        { kind: "notice", text: DISCLAIMER },
        { kind: "source", sources: [{ label: "National Portal of India — helplines", url: "https://www.india.gov.in" }] }
      ],
      "emergency"
    );
  }

  // 3. Knowledge-base retrieval (grounded Q&A)
  const knowledgeHits = KNOWLEDGE.map((k) => {
    let score = 0;
    for (const p of k.patterns) {
      if (lower.includes(p)) score += p.length;
      else {
        const pt = tokenizeSafe(p);
        const qt = tokenizeSafe(lower);
        const overlap = pt.filter((t) => qt.includes(t)).length;
        score += overlap * 3;
      }
    }
    return { k, score };
  })
    .filter((x) => x.score > 4)
    .sort((a, b) => b.score - a.score);

  const serviceMatches = matchService(raw, 3);

  const blocks: AiBlock[] = [];
  let introDone = false;
  const userLoc = lat != null && lng != null;

  if (knowledgeHits[0] && knowledgeHits[0].score > 0) {
    const entry = knowledgeHits[0].k;
    blocks.push({
      kind: "text",
      text: `Here's what I found${userLoc ? " based on your location" : ""}:\n\n${entry.answer}`
    });
    introDone = true;
  }

  // service cards
  if (serviceMatches.length) {
    const top = serviceMatches[0].item;
    if (!blocks.some((b) => b.service?.id === top.id)) {
      blocks.push({
        kind: "text",
        text: introDone
          ? `The most relevant service is:`
          : `I found a relevant service${userLoc ? " based on your location" : ""}:`
      });
      blocks.push({ kind: "service", service: top });
      introDone = true;

      try {
        const { generateDocumentChecklist } = require("./service-intelligence");
        const cl = generateDocumentChecklist(top.id);
        if (cl) blocks.push({ kind: "checklist", checklist: cl });
      } catch {}
    }
    for (const r of serviceMatches.slice(1)) {
      if (!blocks.some((b) => b.service?.id === r.item.id)) blocks.push({ kind: "service", service: r.item });
    }
  }

  // nearby offices
  const officeQuery = serviceMatches[0] ? `${serviceMatches[0].item.officeTypes[0] ?? ""} ${serviceMatches[0].item.keywords[0] ?? ""}` : raw;
  const offices = searchOffices({ q: officeQuery, lat, lng, radiusKm: 30, limit: 5 });
  if (offices.length) {
    blocks.push({
      kind: "offices",
      offices,
      text: userLoc ? "Nearby eligible offices:" : "Relevant government offices:"
    });
  }

  // sources
  const sourceRefs: AiSourceRef[] = [];
  for (const r of serviceMatches.slice(0, 2)) {
    const src = getSource(r.item.sourceId);
    sourceRefs.push({ label: src?.name ?? "Official source", url: r.item.sourceUrl, lastVerified: r.item.lastVerified });
  }
  if (knowledgeHits[0]) {
    const src = getSource(knowledgeHits[0].k.sourceId);
    sourceRefs.push({ label: src?.name ?? "Official source", url: knowledgeHits[0].k.sourceUrl, lastVerified: knowledgeHits[0].k.lastVerified });
  }
  if (sourceRefs.length) blocks.push({ kind: "source", sources: sourceRefs });

  // 4. Fallback — strict authoritative verification
  if (!blocks.length) {
    const related = SERVICES.filter((s) => s.popular).slice(0, 4);
    blocks.push({
      kind: "text",
      text: `Information could not be verified from an authoritative source for "${raw}". CivicPulse AI strictly avoids inventing government requirements or office policies. You may check the official portal or browse verified services below:`
    });
    for (const s of related) blocks.push({ kind: "service", service: s });
    blocks.push({ kind: "notice", text: DISCLAIMER });
  } else {
    blocks.push({ kind: "notice", text: DISCLAIMER });
  }

  return buildResponse(blocks, intent);
}

/**
 * Async generation: runs the retrieval engine first, then — if an
 * OpenAI-compatible endpoint is configured (OPENAI_API_KEY) — asks the model to
 * rephrase the grounded context. Every entity the model returns is validated
 * against the retrieved set; any failure falls back to the local response, so
 * the retrieval engine is always the source of truth.
 */
export async function generateAiResponseAsync(q: string, lat?: number | null, lng?: number | null): Promise<AiResponse> {
  const local = generateAiResponse(q, lat, lng);

  let llmEnabled = false;
  try {
    const { llmEnabled: check } = await import("./llm");
    llmEnabled = check();
  } catch {
    llmEnabled = false;
  }
  if (!llmEnabled) return local;

  try {
    const { rephraseGroundedBlocks } = await import("./llm");
    const blocks = await rephraseGroundedBlocks(local, q.trim());
    if (!blocks) return local;

    // Resolve validated ids back to the full retrieved entities.
    const servicesById = new Map(local.blocks.filter((b) => b.service?.id).map((b) => [b.service!.id, b.service!]));
    const officesBySlug = new Map(local.blocks.flatMap((b) => b.offices ?? []).map((r) => [r.item.slug, r]));
    const sourceByUrl = new Map(local.blocks.flatMap((b) => b.sources ?? []).map((s) => [s.url, s]));

    const resolved: AiBlock[] = blocks.map((b): AiBlock => {
      if (b.kind === "service" && b.service?.id) {
        const full = servicesById.get(b.service.id);
        return full ? { kind: "service", service: full } : b;
      }
      if (b.kind === "offices" && b.offices) {
        const offices = b.offices
          .map((r) => officesBySlug.get(r.item.slug))
          .filter((r): r is Ranked<Office> => Boolean(r));
        return offices.length ? { kind: "offices", offices } : b;
      }
      if (b.kind === "source" && b.sources) {
        const sources = b.sources
          .map((s) => sourceByUrl.get(s.url))
          .filter((s): s is AiSourceRef => Boolean(s));
        return sources.length ? { kind: "source", sources } : b;
      }
      return b;
    });

    // The notice is non-negotiable.
    if (!resolved.some((b) => b.kind === "notice")) resolved.push({ kind: "notice", text: DISCLAIMER });

    return buildResponse(resolved, local.intent, "llm");
  } catch {
    return local; // LLM polish is best-effort; retrieval output is always served
  }
}

export function suggestedPrompts(): string[] {
  return [
    "Which office handles income certificates?",
    "Find government hospitals near me",
    "Where can I apply for a driving licence?",
    "What documents should I prepare for a birth certificate?",
    "Explain this government service simply",
    "Which department handles vehicle registration?"
  ];
}
