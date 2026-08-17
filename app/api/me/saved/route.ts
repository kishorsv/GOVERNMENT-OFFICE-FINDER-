import { NextRequest, NextResponse } from "next/server";
import { getSessionUser, requireUser } from "@/lib/auth";
import { updateUser } from "@/lib/store";
import { getOffice } from "@/data/offices";
import { getService } from "@/data/services";

export const runtime = "nodejs";

export async function GET() {
  const user = await requireUser();
  if (!user) return NextResponse.json({ user: null });
  return NextResponse.json({
    user: {
      savedOffices: user.savedOffices,
      savedServices: user.savedServices,
      recentSearches: user.recentSearches
    }
  });
}

export async function POST(req: NextRequest) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });

  try {
    const body = await req.json();
    const kind = body?.kind === "office" ? "office" : "service";
    const id = String(body?.id ?? "");
    if (!id) return NextResponse.json({ error: "Missing id." }, { status: 400 });

    if (kind === "office" && !getOffice(id)) return NextResponse.json({ error: "Unknown office." }, { status: 400 });
    if (kind === "service" && !getService(id)) return NextResponse.json({ error: "Unknown service." }, { status: 400 });

    const key = kind === "office" ? "savedOffices" : "savedServices";
    const list = user[key];
    const exists = list.includes(id);
    const next = exists ? list.filter((x) => x !== id) : [...list, id];

    await updateUser(user.id, { [key]: next });
    return NextResponse.json({ saved: !exists, ids: next });
  } catch {
    return NextResponse.json({ error: "Could not update saved items." }, { status: 500 });
  }
}
