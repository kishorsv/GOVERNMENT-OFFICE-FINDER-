import type { AiBlock, AiResponse } from "./ai-types";

/**
 * Optional LLM polish layer.
 *
 * The retrieval engine (lib/ai.ts) remains the source of truth: it decides
 * which services, offices and sources appear. When OPENAI_API_KEY is set, this
 * module asks a compatible chat-completions model to *rephrase* that grounded
 * context in natural language, then VALIDATES every entity the model returns
 * against the retrieved set. Anything unknown is dropped; any failure falls
 * back to the local response. The LLM can never add facts on its own.
 */

export interface LlmConfig {
  apiKey: string;
  baseUrl: string;
  model: string;
  timeoutMs: number;
}

export function llmEnabled(): boolean {
  return Boolean(process.env.OPENAI_API_KEY);
}

export function llmConfig(): LlmConfig {
  return {
    apiKey: process.env.OPENAI_API_KEY ?? "",
    baseUrl: (process.env.OPENAI_BASE_URL ?? "https://api.openai.com/v1").replace(/\/$/, ""),
    model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
    timeoutMs: Number(process.env.OPENAI_TIMEOUT_MS ?? 20000)
  };
}

// ── Ground truth extracted from the retrieved response ──────────────
export interface GroundTruth {
  serviceIds: string[];
  officeSlugs: string[];
  sourceUrls: string[];
  /** Free-text answer paragraphs from the knowledge base (retrieval, not LLM). */
  answerTexts: string[];
  intent: string;
}

export function extractGroundTruth(resp: AiResponse): GroundTruth {
  const serviceIds = new Set<string>();
  const officeSlugs = new Set<string>();
  const sourceUrls = new Set<string>();
  const answerTexts: string[] = [];
  for (const b of resp.blocks) {
    if (b.service?.id) serviceIds.add(b.service.id);
    if (b.service?.sourceUrl) sourceUrls.add(b.service.sourceUrl);
    for (const o of b.offices ?? []) officeSlugs.add(o.item.slug);
    for (const s of b.sources ?? []) sourceUrls.add(s.url);
    if (b.kind === "text" && b.text) answerTexts.push(b.text);
  }
  return {
    serviceIds: [...serviceIds],
    officeSlugs: [...officeSlugs],
    sourceUrls: [...sourceUrls],
    answerTexts,
    intent: resp.intent
  };
}

// ── Validation: the model may only reference retrieved entities ─────
const MAX_TEXT_BLOCKS = 8;
const MAX_TEXT_CHARS = 700;
const MAX_OFFICES_PER_BLOCK = 5;

export function validateBlocks(candidate: unknown, ground: GroundTruth): AiBlock[] | null {
  if (!Array.isArray(candidate)) return null;
  const out: AiBlock[] = [];
  for (const raw of candidate) {
    if (!raw || typeof raw !== "object") return null;
    const b = raw as Record<string, unknown>;
    const kind = b.kind;
    if (kind === "text") {
      const text = typeof b.text === "string" ? b.text.trim() : "";
      if (!text || text.length > MAX_TEXT_CHARS) continue;
      if (out.filter((x) => x.kind === "text").length >= MAX_TEXT_BLOCKS) continue;
      out.push({ kind: "text", text });
    } else if (kind === "service") {
      const id = String(b.id ?? "");
      if (!ground.serviceIds.includes(id)) continue; // unknown → drop
      out.push({ kind: "service", service: { id } as AiBlock["service"] });
    } else if (kind === "offices") {
      const ids = Array.isArray(b.ids) ? b.ids.map(String) : [];
      const slugs = ids.filter((s) => ground.officeSlugs.includes(s));
      if (slugs.length === 0) continue;
      out.push({ kind: "offices", offices: slugs.slice(0, MAX_OFFICES_PER_BLOCK).map((slug) => ({ item: { slug } })) as AiBlock["offices"] });
    } else if (kind === "source") {
      const urls = Array.isArray(b.urls) ? b.urls.map(String) : [];
      const valid = urls.filter((u) => ground.sourceUrls.includes(u));
      if (valid.length === 0) continue;
      out.push({ kind: "source", sources: valid.map((url) => ({ label: "", url })) });
    } else if (kind === "notice") {
      const text = typeof b.text === "string" ? b.text.trim() : "";
      if (text && text.length <= 400) out.push({ kind: "notice", text });
    } else {
      return null; // unknown kind → reject the whole candidate
    }
  }
  if (out.length === 0) return null;
  // Always keep at least the answer text if the retrieval had one.
  if (ground.answerTexts.length > 0 && !out.some((x) => x.kind === "text")) return null;
  return out;
}

// ── Prompt ──────────────────────────────────────────────────────────
function buildSystemPrompt(): string {
  return [
    "You are Civic AI, a helpful assistant inside CivicFind — an INDEPENDENT civic-information platform for India (not a government website).",
    "You are given a set of VERIFIED facts retrieved from the CivicFind knowledge base, along with services, offices and official sources.",
    "Your job: REWRITE the retrieved answer text into clear, natural, well-structured language for a citizen.",
    "HARD RULES:",
    "1. Never invent offices, addresses, phone numbers, schemes, eligibility, or application status.",
    "2. Only reference services/offices/sources from the provided lists — by their exact ids.",
    "3. Never claim to be a government officer and never claim applications are approved.",
    "4. Do not add numbers or helplines that are not in the provided facts.",
    "5. Reply with JSON ONLY — no markdown fences, no commentary.",
    "Respond in the same language the user wrote in when reasonable.",
    "The JSON shape: {\"blocks\":[{\"kind\":\"text\",\"text\":\"...\"} OR {\"kind\":\"service\",\"id\":\"<service id>\"} OR {\"kind\":\"offices\",\"ids\":[\"<office slug>\"]} OR {\"kind\":\"source\",\"urls\":[\"<exact source url>\"]} OR {\"kind\":\"notice\",\"text\":\"...\"}]}"
  ].join("\n");
}

function buildUserPrompt(query: string, ground: GroundTruth, rendered: { services: string; offices: string; sources: string }): string {
  return [
    `User query: "${query}"`,
    "",
    "Retrieved answer text (paraphrase this, do not invent beyond it):",
    ground.answerTexts.length ? ground.answerTexts.join("\n---\n") : "(none)",
    "",
    "Available services (id | name):",
    rendered.services || "(none)",
    "",
    "Available offices (slug | name | distance if known):",
    rendered.offices || "(none)",
    "",
    "Available official sources (exact url | label):",
    rendered.sources || "(none)",
    "",
    "Build the response blocks now."
  ].join("\n");
}

// ── Call ────────────────────────────────────────────────────────────
export async function rephraseGroundedBlocks(
  resp: AiResponse,
  query: string
): Promise<AiBlock[] | null> {
  if (!llmEnabled()) return null;
  const cfg = llmConfig();
  const ground = extractGroundTruth(resp);

  const services = [...new Set(resp.blocks.filter((b) => b.service?.id).map((b) => b.service!.id))];
  const offices = [...new Set(resp.blocks.flatMap((b) => b.offices ?? []).map((r) => r.item.slug))];
  const sources = [...new Set(resp.blocks.flatMap((b) => b.sources ?? []).map((s) => s.url))];

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), cfg.timeoutMs);
  try {
    const res = await fetch(`${cfg.baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${cfg.apiKey}`
      },
      signal: controller.signal,
      body: JSON.stringify({
        model: cfg.model,
        temperature: 0.3,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: buildSystemPrompt() },
          { role: "user", content: buildUserPrompt(query, ground, { services: services.join(", ") || "(none)", offices: offices.join(", ") || "(none)", sources: sources.join(", ") || "(none)" }) }
        ]
      })
    });
    if (!res.ok) {
      await res.text().catch(() => "");
      return null; // fall back to retrieval output
    }
    const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    const content = data.choices?.[0]?.message?.content;
    if (!content) return null;

    const parsed = parseJson(content);
    const blocks = validateBlocks(parsed?.blocks, ground);
    if (!blocks) return null; // failed validation → retrieval output
    return blocks;
  } catch {
    return null; // any failure → retrieval output
  } finally {
    clearTimeout(timer);
  }
}

function parseJson(content: string): { blocks?: unknown } | null {
  const trimmed = content.trim();
  const fenced = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/);
  const body = fenced ? fenced[1] : trimmed;
  try {
    return JSON.parse(body) as { blocks?: unknown };
  } catch {
    // try to find the first { ... } object
    const start = body.indexOf("{");
    const end = body.lastIndexOf("}");
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(body.slice(start, end + 1)) as { blocks?: unknown };
      } catch {
        return null;
      }
    }
    return null;
  }
}
