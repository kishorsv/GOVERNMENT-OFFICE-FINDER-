/** Haversine distance between two coordinates in kilometres. */
export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function formatDistance(km: number): string {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(1)} km`;
}

/** Approximate geocode for a query that includes a known city/district/PIN. */
export function matchLocation(query: string): { lat: number; lng: number; label: string } | null {
  const q = query.toLowerCase();
  const places: { keys: string[]; lat: number; lng: number; label: string }[] = [
    { keys: ["bengaluru", "bangalore", "blr"], lat: 12.9716, lng: 77.5946, label: "Bengaluru" },
    { keys: ["mysuru", "mysore"], lat: 12.2958, lng: 76.6394, label: "Mysuru" },
    { keys: ["mangaluru", "mangalore"], lat: 12.9141, lng: 74.856, label: "Mangaluru" },
    { keys: ["hubballi", "hubli", "dharwad"], lat: 15.3647, lng: 75.124, label: "Hubballi-Dharwad" },
    { keys: ["belagavi", "belgaum"], lat: 15.8497, lng: 74.4977, label: "Belagavi" },
    { keys: ["tumakuru", "tumkur"], lat: 13.3379, lng: 77.1173, label: "Tumakuru" },
    { keys: ["kalaburagi", "gulbarga"], lat: 17.3297, lng: 76.8343, label: "Kalaburagi" },
    { keys: ["delhi", "new delhi", "ncr"], lat: 28.6139, lng: 77.209, label: "Delhi" },
    { keys: ["mumbai", "bombay"], lat: 19.076, lng: 72.8777, label: "Mumbai" },
    { keys: ["chennai", "madras"], lat: 13.0827, lng: 80.2707, label: "Chennai" },
    { keys: ["hyderabad"], lat: 17.385, lng: 78.4867, label: "Hyderabad" },
    { keys: ["karnataka", "kar"], lat: 14.5, lng: 75.5, label: "Karnataka" },
    { keys: ["koramangala"], lat: 12.9352, lng: 77.6245, label: "Koramangala, Bengaluru" },
    { keys: ["jayanagar"], lat: 12.925, lng: 77.5938, label: "Jayanagar, Bengaluru" },
    { keys: ["indiranagar"], lat: 12.9784, lng: 77.6408, label: "Indiranagar, Bengaluru" },
    { keys: ["whitefield"], lat: 12.9698, lng: 77.7499, label: "Whitefield, Bengaluru" },
    { keys: ["hebbal"], lat: 13.0358, lng: 77.597, label: "Hebbal, Bengaluru" },
    { keys: ["rajajinagar"], lat: 12.9898, lng: 77.552, label: "Rajajinagar, Bengaluru" }
  ];
  const hit = places.find((p) => p.keys.some((k) => q.includes(k)));
  return hit ? { lat: hit.lat, lng: hit.lng, label: hit.label } : null;
}

/** Best-effort PIN → approximate coordinate (Karnataka-centric demo mapping). */
export function pinToLocation(pin: string): { lat: number; lng: number; label: string } | null {
  const p = pin.trim();
  if (!/^\d{6}$/.test(p)) return null;
  const ranges: { lo: number; hi: number; lat: number; lng: number; label: string }[] = [
    { lo: 560000, hi: 560199, lat: 12.9716, lng: 77.5946, label: "Bengaluru" },
    { lo: 560200, hi: 560299, lat: 12.96, lng: 77.75, label: "Bengaluru East" },
    { lo: 560300, hi: 560399, lat: 12.92, lng: 77.62, label: "Bengaluru South" },
    { lo: 570000, hi: 570099, lat: 12.2958, lng: 76.6394, label: "Mysuru" },
    { lo: 575000, hi: 575099, lat: 12.9141, lng: 74.856, label: "Mangaluru" },
    { lo: 580000, hi: 580099, lat: 15.3647, lng: 75.124, label: "Hubballi-Dharwad" },
    { lo: 590000, hi: 590099, lat: 15.8497, lng: 74.4977, label: "Belagavi" },
    { lo: 572100, hi: 572199, lat: 13.3379, lng: 77.1173, label: "Tumakuru" },
    { lo: 585100, hi: 585199, lat: 17.3297, lng: 76.8343, label: "Kalaburagi" },
    { lo: 110000, hi: 110199, lat: 28.6139, lng: 77.209, label: "New Delhi" },
    { lo: 400000, hi: 400199, lat: 19.076, lng: 72.8777, label: "Mumbai" },
    { lo: 600000, hi: 600199, lat: 13.0827, lng: 80.2707, label: "Chennai" },
    { lo: 500000, hi: 500199, lat: 17.385, lng: 78.4867, label: "Hyderabad" }
  ];
  const pinNum = parseInt(p, 10);
  const hit = ranges.find((r) => pinNum >= r.lo && pinNum <= r.hi);
  return hit ? { lat: hit.lat, lng: hit.lng, label: hit.label } : null;
}

export function bboxForRadius(lat: number, lng: number, radiusKm: number) {
  const dLat = radiusKm / 111;
  const dLng = radiusKm / (111 * Math.cos((lat * Math.PI) / 180));
  return { minLat: lat - dLat, maxLat: lat + dLat, minLng: lng - dLng, maxLng: lng + dLng };
}
