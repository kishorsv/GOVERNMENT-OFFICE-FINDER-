import { NextRequest, NextResponse } from "next/server";
import { addReport, uid } from "@/lib/store";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const type = body?.type === "office" || body?.type === "service" ? body.type : "other";
    const issue = String(body?.issue ?? "").trim().slice(0, 200);
    if (!issue) return NextResponse.json({ error: "Issue is required." }, { status: 400 });
    const report = {
      id: uid("rpt"),
      type: type as "office" | "service" | "other",
      targetId: body?.targetId ? String(body.targetId).slice(0, 80) : undefined,
      targetName: String(body?.targetName ?? "").slice(0, 160),
      issue,
      details: String(body?.details ?? "").trim().slice(0, 1000),
      contact: String(body?.contact ?? "").trim().slice(0, 160),
      status: "open" as const,
      createdAt: new Date().toISOString()
    };
    await addReport(report);
    return NextResponse.json({ ok: true, id: report.id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Could not submit report." }, { status: 500 });
  }
}
