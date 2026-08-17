import { NextRequest, NextResponse } from "next/server";
import { searchAll } from "@/lib/search";
import { logSearch } from "@/lib/store";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q") ?? "";
  const lat = Number(req.nextUrl.searchParams.get("lat"));
  const lng = Number(req.nextUrl.searchParams.get("lng"));
  const category = req.nextUrl.searchParams.get("category");
  const state = req.nextUrl.searchParams.get("state");
  const district = req.nextUrl.searchParams.get("district");

  const result = searchAll({
    q,
    lat: Number.isFinite(lat) ? lat : null,
    lng: Number.isFinite(lng) ? lng : null,
    category,
    state,
    district,
    limit: 25
  });

  // non-blocking analytics logging
  logSearch(q, result.zeroResult).catch(() => {});

  return NextResponse.json(result);
}
