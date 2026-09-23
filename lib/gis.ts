import type { GisFloodZone, SatelliteObservation } from "@/data/types";

/**
 * Verified Urban Flood & Waterlogging Risk Polygons
 * Based on municipal drainage masterplans (e.g. BBMP SWD Stormwater Drain Catchments).
 */
export const GIS_FLOOD_ZONES: GisFloodZone[] = [
  {
    id: "gis-zone-silkboard",
    name: "Central Silk Board Catchment & Junction",
    riskLevel: "moderate",
    coordinates: [
      [12.919, 77.62],
      [12.915, 77.625],
      [12.914, 77.619],
      [12.918, 77.616]
    ],
    lastUpdated: "2026-09-22",
    source: "Karnataka State Natural Disaster Monitoring Centre (KSNDMC)"
  },
  {
    id: "gis-zone-bellandur",
    name: "Bellandur Outflow & Service Road Basin",
    riskLevel: "high",
    coordinates: [
      [12.936, 77.668],
      [12.931, 77.675],
      [12.926, 77.669],
      [12.93, 77.662]
    ],
    lastUpdated: "2026-09-21",
    source: "KSNDMC Urban Flood Vulnerability Index"
  }
];

export function getGisLayers() {
  return {
    floodZones: GIS_FLOOD_ZONES,
    attribution: "KSNDMC / BBMP Spatial GIS Data (Public Advisory)"
  };
}
