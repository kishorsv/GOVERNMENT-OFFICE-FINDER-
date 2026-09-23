import type { SatelliteObservation } from "@/data/types";

/**
 * Satellite & Remote Sensing Intelligence Adapter.
 * 
 * CRITICAL CIVIC POLICY:
 * Satellite observations are strictly used for ground/land context, flood inundation,
 * and environmental change. Satellite data NEVER determines internal office desk operations.
 */
export const SATELLITE_OBSERVATIONS: SatelliteObservation[] = [
  {
    id: "sat-copernicus-01",
    targetArea: "Outer Ring Road Lowland Basin",
    lat: 12.928,
    lng: 77.672,
    observationType: "flood_inundation",
    severity: "caution",
    confidence: "high",
    sourceSatellite: "Sentinel-2 / Copernicus Multi-Spectral Imagery",
    observedAt: "2026-09-22T05:30:00Z",
    details: "Surface water accumulation detected along storm drains adjacent to transport corridors."
  },
  {
    id: "sat-isro-02",
    targetArea: "Whitefield Metro Extension Corridor",
    lat: 12.969,
    lng: 77.749,
    observationType: "infrastructure",
    severity: "clear",
    confidence: "high",
    sourceSatellite: "ISRO Bhuvan / Cartosat High-Resolution Earth Observation",
    observedAt: "2026-09-20T09:15:00Z",
    details: "Civil road realignment works completed; pedestrian access to administrative facilities restored."
  }
];

export const SATELLITE_TILE_URL = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
export const SATELLITE_ATTRIBUTION = "Tiles &copy; Esri, Earthstar Geographics, USDA, USGS, AeroGRID, IGN, and the GIS User Community";

export function getSatelliteObservations(): SatelliteObservation[] {
  return SATELLITE_OBSERVATIONS;
}
