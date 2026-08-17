"use client";

import { LocateFixed, MapPin } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { Service } from "@/data/types";
import { useGeolocation } from "@/lib/hooks";
import { searchOffices } from "@/lib/search";
import { OfficeCard, OfficeCardSkeletonRow } from "../cards/OfficeCard";
import { EmptyState } from "../ui/States";

export function NearbyOffices({ service }: { service: Service }) {
  const { geo, request } = useGeolocation();
  const [offices, setOffices] = useState<Awaited<ReturnType<typeof searchOffices>>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => {
      const q = `${service.officeTypes[0] ?? ""} ${service.keywords[0] ?? ""}`;
      setOffices(searchOffices({ q, lat: geo.lat, lng: geo.lng, radiusKm: 40, limit: 4 }));
      setLoading(false);
    }, 350);
    return () => clearTimeout(t);
  }, [geo.status, geo.lat, geo.lng, service]);

  const usingLocation = geo.status === "granted";

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-navy-600">
          {usingLocation
            ? "Sorted by distance from your current location."
            : "Sorted by relevance. Share your location to sort by distance."}
        </p>
        {!usingLocation && (
          <button onClick={request} className="btn-secondary !py-2 text-xs">
            <LocateFixed className="h-4 w-4" aria-hidden /> Use My Location
          </button>
        )}
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {[0, 1, 2, 3].map((i) => (
            <OfficeCardSkeletonRow key={i} />
          ))}
        </div>
      ) : offices.length === 0 ? (
        <EmptyState
          icon={MapPin}
          title="No matching offices in this area"
          description="We couldn't find a matching office nearby. Try browsing the full directory or searching by city, district or PIN code."
          action={
            <a href={`/offices?q=${encodeURIComponent(service.officeTypes[0] ?? service.name)}`} className="btn-primary">
              Browse offices
            </a>
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {offices.map((r, i) => (
            <OfficeCard key={r.item.id} office={r.item} distanceKm={r.distanceKm} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
