import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { addAudit, addOfficeToStore, uid } from "@/lib/store";
import type { Office } from "@/data/types";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  try {
    const body = await req.json();
    const name = String(body?.name ?? "").trim();
    const city = String(body?.city ?? "").trim();
    const district = String(body?.district ?? "").trim();
    const state = String(body?.state ?? "").trim();
    const lat = Number(body?.lat);
    const lng = Number(body?.lng);
    const officeType = String(body?.officeType ?? "Government Office").trim();
    const category = String(body?.category ?? "administrative");

    if (!name || !city || !district || !state || !Number.isFinite(lat) || !Number.isFinite(lng)) {
      return NextResponse.json({ error: "Name, city, district, state, lat and lng are required." }, { status: 400 });
    }

    const id = uid("off");
    const office: Office = {
      id,
      slug: `${id}-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40)}`,
      name,
      category: category as Office["category"],
      officeType,
      departmentId: "dept-revenue",
      state,
      district,
      city,
      address: String(body?.address ?? "").trim() || `${city}, ${state}`,
      pinCode: String(body?.pinCode ?? "").trim().slice(0, 6),
      lat,
      lng,
      description: String(body?.description ?? "").trim() || `Government office in ${city}, ${district}.`,
      services: [],
      accessibility: { wheelchairAccess: null, accessibleEntrance: null, parking: null, restroom: null, assistanceDesk: null },
      verification: { status: "unverified", lastUpdated: new Date().toISOString().slice(0, 10) }
    };

    await addOfficeToStore(office);
    await addAudit({
      id: `aud_${Date.now().toString(36)}`,
      adminEmail: admin.email,
      action: "create",
      targetType: "office",
      targetId: office.id,
      details: `Created office "${office.name}" (${city}, ${state}) — staged as unverified`,
      createdAt: new Date().toISOString()
    });

    return NextResponse.json({ ok: true, office }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Could not create office." }, { status: 500 });
  }
}
