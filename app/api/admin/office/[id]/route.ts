import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { addAudit, archiveOffice, setVerificationOverride } from "@/lib/store";
import { getOffice } from "@/data/offices";
import { officeById } from "@/lib/offices-runtime";

export const runtime = "nodejs";

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const office = officeById(params.id) ?? getOffice(params.id);
  if (!office) return NextResponse.json({ error: "Office not found." }, { status: 404 });

  try {
    const body = await req.json();
    const action = body?.action;

    if (action === "verify") {
      const status = ["verified", "needs_review", "unverified"].includes(body?.status) ? body.status : "unverified";
      const lastVerified = new Date().toISOString().slice(0, 10);
      await setVerificationOverride(params.id, status, lastVerified, body?.sourceId ?? office.verification.sourceId);
      await addAudit({
        id: `aud_${Date.now().toString(36)}`,
        adminEmail: admin.email,
        action: "verify",
        targetType: "office",
        targetId: office.id,
        details: `Set verification to "${status}" for ${office.name}`,
        createdAt: new Date().toISOString()
      });
      return NextResponse.json({ ok: true, status, lastVerified });
    }

    if (action === "archive") {
      const archived = Boolean(body?.archived);
      await archiveOffice(office.id, archived);
      await addAudit({
        id: `aud_${Date.now().toString(36)}`,
        adminEmail: admin.email,
        action: archived ? "archive" : "unarchive",
        targetType: "office",
        targetId: office.id,
        details: `${archived ? "Archived" : "Restored"} ${office.name}`,
        createdAt: new Date().toISOString()
      });
      return NextResponse.json({ ok: true, archived });
    }

    return NextResponse.json({ error: "Unknown action." }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Update failed." }, { status: 500 });
  }
}
