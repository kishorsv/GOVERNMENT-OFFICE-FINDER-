import { NextRequest, NextResponse } from "next/server";
import { generateAiResponseAsync } from "@/lib/ai";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const q = typeof body?.q === "string" ? body.q.trim().slice(0, 300) : "";
    if (!q) {
      return NextResponse.json({ error: "Query is required." }, { status: 400 });
    }
    const lat = typeof body?.lat === "number" && Number.isFinite(body.lat) ? body.lat : null;
    const lng = typeof body?.lng === "number" && Number.isFinite(body.lng) ? body.lng : null;

    // Retrieval engine is always the source of truth; the async path adds
    // optional LLM rephrasing when OPENAI_API_KEY is configured, and falls
    // back to the local response on any failure.
    const response = await generateAiResponseAsync(q, lat, lng);
    return NextResponse.json(response);
  } catch {
    return NextResponse.json({ error: "Civic AI is temporarily unavailable." }, { status: 500 });
  }
}
