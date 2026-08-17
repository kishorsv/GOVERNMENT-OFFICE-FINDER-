import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { addAudit, updateReportStatus } from "@/lib/store";

export const runtime = "nodejs";

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  try {
    const body = await req.json();
    const status = ["open", "reviewing", "resolved", "dismissed"].includes(body?.status) ? body.status : "open";
    const report = await updateReportStatus(params.id, status);
    if (!report) return NextResponse.json({ error: "Report not found." }, { status: 404 });
    await addAudit({
      id: `aud_${Date.now().toString(36)}`,
      adminEmail: admin.email,
      action: "report",
      targetType: "report",
      targetId: report.id,
      details: `Marked report "${report.issue}" as ${status}`,
      createdAt: new Date().toISOString()
    });
    return NextResponse.json({ ok: true, status });
  } catch {
    return NextResponse.json({ error: "Update failed." }, { status: 500 });
  }
}
