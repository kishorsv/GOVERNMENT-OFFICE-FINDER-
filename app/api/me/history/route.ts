import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { updateUser } from "@/lib/store";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  try {
    const body = await req.json();
    const q = String(body?.q ?? "").trim().slice(0, 120);
    if (!q) return NextResponse.json({ error: "Missing query." }, { status: 400 });
    const history = [{ q, at: new Date().toISOString() }, ...user.recentSearches.filter((h) => h.q.toLowerCase() !== q.toLowerCase())].slice(0, 20);
    await updateUser(user.id, { recentSearches: history });
    return NextResponse.json({ history });
  } catch {
    return NextResponse.json({ error: "Could not save search." }, { status: 500 });
  }
}
