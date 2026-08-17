import { NextRequest, NextResponse } from "next/server";
import { loginUser, setSession } from "@/lib/auth";

export const runtime = "nodejs";

// simple in-memory rate limit per IP (demo-grade)
const attempts = new Map<string, number[]>();

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const now = Date.now();
  const recent = (attempts.get(ip) ?? []).filter((t) => now - t < 60_000);
  if (recent.length >= 10) {
    return NextResponse.json({ error: "Too many attempts. Please wait a minute." }, { status: 429 });
  }
  recent.push(now);
  attempts.set(ip, recent);

  try {
    const body = await req.json();
    const email = String(body?.email ?? "").trim().toLowerCase();
    const password = String(body?.password ?? "");
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }
    const result = await loginUser(email, password);
    if (!result.ok || !result.user) {
      return NextResponse.json({ error: result.error ?? "Login failed." }, { status: 401 });
    }
    await setSession(result.user.id);
    return NextResponse.json({
      user: { id: result.user.id, name: result.user.name, email: result.user.email, role: result.user.role }
    });
  } catch {
    return NextResponse.json({ error: "Login failed." }, { status: 500 });
  }
}
