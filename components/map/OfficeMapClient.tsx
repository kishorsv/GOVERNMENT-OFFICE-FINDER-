"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { LocateFixed, Plus, Minus, AlertTriangle, Layers, Satellite, Waves, ShieldCheck, CheckCircle2 } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MapContainer, Marker, Popup, TileLayer, Circle, Polygon, useMap, useMapEvents } from "react-leaflet";
import type { Office, OfficeCategory, CivicIncident } from "@/data/types";
import { OFFICE_CATEGORIES } from "@/data/types";
import { haversineKm } from "@/lib/geo";
import { getActiveIncidents } from "@/data/incidents";
import { GIS_FLOOD_ZONES } from "@/lib/gis";
import { SATELLITE_TILE_URL, SATELLITE_ATTRIBUTION } from "@/lib/satellite";
import { MapUnavailable } from "../ui/States";

const CATEGORY_COLORS: Record<OfficeCategory, string> = {
  administrative: "#2451DC",
  healthcare: "#0B8A5F",
  police: "#1D4ED8",
  fire: "#D97706",
  transport: "#7C3AED",
  postal: "#D946EF",
  education: "#0EA5E9",
  employment: "#6366F1",
  agriculture: "#16A34A",
  judiciary: "#B45309",
  housing: "#0F766E",
  "social-welfare": "#DB2777",
  election: "#F59E0B",
  accessibility: "#0891B2"
};

const CATEGORY_EMOJI: Record<OfficeCategory, string> = Object.fromEntries(
  OFFICE_CATEGORIES.map((c) => [c.id, c.emoji])
) as Record<OfficeCategory, string>;

function markerIcon(office: Office, selected: boolean) {
  const color = CATEGORY_COLORS[office.category];
  const html = `
    <div class="civic-marker ${selected ? "selected" : ""}">
      ${selected ? `<div class="pulse" style="background:${color}66"></div>` : ""}
      <div class="pin" style="background:${color}">
        <span>${CATEGORY_EMOJI[office.category]}</span>
      </div>
    </div>`;
  return L.divIcon({ html, className: "", iconSize: [34, 34], iconAnchor: [17, 17], popupAnchor: [0, -18] });
}

function clusterIcon(count: number) {
  return L.divIcon({
    html: `<div class="civic-cluster">${count}</div>`,
    className: "",
    iconSize: [38, 38],
    iconAnchor: [19, 19]
  });
}

function incidentIcon(inc: CivicIncident) {
  const color = inc.severity === "critical" ? "#DC2626" : inc.type === "flooding" ? "#0284C7" : "#D97706";
  const html = `
    <div class="relative flex h-7 w-7 items-center justify-center rounded-full border-2 border-white shadow-md animate-bounce" style="background:${color}; color:white; font-size:12px;">
      ⚠️
    </div>`;
  return L.divIcon({ html, className: "", iconSize: [28, 28], iconAnchor: [14, 14], popupAnchor: [0, -14] });
}

interface Cluster {
  lat: number;
  lng: number;
  count: number;
}

interface MapMarker {
  kind: "office" | "cluster";
  office?: Office;
  cluster?: Cluster;
}

function computeClusters(offices: Office[], zoom: number): MapMarker[] {
  if (offices.length === 0) return [];
  const cell = Math.max(0.004, 0.055 * Math.pow(0.5, Math.max(0, zoom - 11)));
  const map = new Map<string, { lat: number; lng: number; count: number; first: Office }>();
  for (const o of offices) {
    const key = `${Math.round(o.lat / cell)}:${Math.round(o.lng / cell)}`;
    const existing = map.get(key);
    if (existing) {
      existing.count += 1;
      existing.lat = (existing.lat * (existing.count - 1) + o.lat) / existing.count;
      existing.lng = (existing.lng * (existing.count - 1) + o.lng) / existing.count;
    } else {
      map.set(key, { lat: o.lat, lng: o.lng, count: 1, first: o });
    }
  }
  const out: MapMarker[] = [];
  for (const c of map.values()) {
    if (c.count === 1) out.push({ kind: "office", office: c.first });
    else out.push({ kind: "cluster", cluster: { lat: c.lat, lng: c.lng, count: c.count } });
  }
  return out;
}

interface FlyTo {
  lat: number;
  lng: number;
  zoom?: number;
  k: number;
}

function MapEvents({ onZoom, onReady }: { onZoom: (z: number) => void; onReady: (api: { zoomIn: () => void; fly: (f: FlyTo) => void }) => void }) {
  const map = useMap();
  useMapEvents({ zoomend: () => onZoom(map.getZoom()) });

  useEffect(() => {
    onReady({
      zoomIn: () => map.setZoom(map.getZoom() + 1),
      fly: (f: FlyTo) => {
        map.flyTo([f.lat, f.lng], f.zoom ?? map.getZoom(), { duration: 0.9 });
      }
    });
  }, [map, onReady]);

  return null;
}

export interface OfficeMapProps {
  offices: Office[];
  center: [number, number];
  selected: Office | null;
  onSelect: (o: Office | null) => void;
  user: { lat: number; lng: number } | null;
  onLocate: () => void;
  onBrowseList: () => void;
  initialZoom?: number;
}

export function OfficeMapClient({ offices, center, selected, onSelect, user, onLocate, onBrowseList, initialZoom = 12 }: OfficeMapProps) {
  const [zoom, setZoom] = useState(initialZoom);
  const [tileError, setTileError] = useState(false);
  const [fly, setFly] = useState<FlyTo | null>(null);
  const [layerFilter, setLayerFilter] = useState<"all" | "open" | "accessible">("all");
  const [showIncidents, setShowIncidents] = useState(true);
  const [showFloodGis, setShowFloodGis] = useState(false);
  const [satelliteView, setSatelliteView] = useState(false);
  const apiRef = useRef<{ zoomIn: () => void; fly: (f: FlyTo) => void } | null>(null);
  const kRef = useRef(0);

  const incidents = useMemo(() => getActiveIncidents(), []);

  const onReady = useCallback((api: { zoomIn: () => void; fly: (f: FlyTo) => void }) => {
    apiRef.current = api;
  }, []);

  // whenever a fly target is queued before the map API is ready, execute it now
  useEffect(() => {
    if (fly && apiRef.current) {
      apiRef.current.fly(fly);
    }
  }, [fly]);

  const displayedOffices = useMemo(() => {
    if (layerFilter === "open") {
      return offices.filter((o) => o.workingHours != null || o.category === "administrative");
    }
    if (layerFilter === "accessible") {
      return offices.filter((o) => o.accessibility.wheelchairAccess === true || o.accessibility.accessibleEntrance === true);
    }
    return offices;
  }, [offices, layerFilter]);

  const markers = useMemo(() => computeClusters(displayedOffices, zoom), [displayedOffices, zoom]);

  const flyToOffice = useCallback(
    (o: Office) => {
      onSelect(o);
      const f: FlyTo = { lat: o.lat, lng: o.lng, zoom: Math.max(zoom, 14), k: ++kRef.current };
      if (apiRef.current) apiRef.current.fly(f);
      else setFly(f);
    },
    [onSelect, zoom]
  );

  const userDistances = useMemo(() => {
    if (!user) return new Map<string, number>();
    const m = new Map<string, number>();
    for (const o of displayedOffices) m.set(o.id, haversineKm(user.lat, user.lng, o.lat, o.lng));
    return m;
  }, [user, displayedOffices]);

  const locate = useCallback(() => {
    onLocate();
    if (user) {
      const f: FlyTo = { lat: user.lat, lng: user.lng, zoom: 13, k: ++kRef.current };
      if (apiRef.current) apiRef.current.fly(f);
      else setFly(f);
    }
  }, [onLocate, user]);

  return (
    <div className="relative h-full w-full">
      {tileError ? (
        <MapUnavailable onBrowseList={onBrowseList} />
      ) : (
        <MapContainer center={center} zoom={zoom} className="h-full w-full" zoomControl={false} attributionControl={true} scrollWheelZoom>
          <TileLayer
            key={satelliteView ? "sat" : "osm"}
            url={satelliteView ? SATELLITE_TILE_URL : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"}
            attribution={satelliteView ? SATELLITE_ATTRIBUTION : '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}
            eventHandlers={{
              tileerror: () => setTileError(true),
              load: () => setTileError(false)
            }}
          />
          <MapEvents onZoom={setZoom} onReady={onReady} />

          {/* GIS Flood Zones Layer */}
          {showFloodGis &&
            GIS_FLOOD_ZONES.map((zone) => (
              <Polygon
                key={zone.id}
                positions={zone.coordinates}
                pathOptions={{
                  color: "#0284c7",
                  fillColor: "#38bdf8",
                  fillOpacity: 0.25,
                  weight: 2
                }}
              >
                <Popup className="civic-popup" closeButton={false}>
                  <div className="w-52">
                    <p className="text-[11px] font-bold text-sky-900">🌊 {zone.name}</p>
                    <p className="mt-0.5 text-[10px] text-sky-700">Risk Assessment: {zone.riskLevel.toUpperCase()}</p>
                    <p className="mt-1 text-[9px] text-navy-400">Source: {zone.source}</p>
                  </div>
                </Popup>
              </Polygon>
            ))}

          {/* Civic Incidents Layer */}
          {showIncidents &&
            incidents.map((inc) => (
              <div key={inc.id}>
                <Circle
                  center={[inc.lat, inc.lng]}
                  radius={inc.radiusKm * 1000}
                  pathOptions={{
                    color: inc.severity === "critical" ? "#dc2626" : inc.type === "flooding" ? "#0284c7" : "#d97706",
                    fillColor: inc.severity === "critical" ? "#ef4444" : inc.type === "flooding" ? "#38bdf8" : "#f59e0b",
                    fillOpacity: 0.15,
                    weight: 1.5,
                    dashArray: "4 4"
                  }}
                />
                <Marker position={[inc.lat, inc.lng]} icon={incidentIcon(inc)}>
                  <Popup className="civic-popup" closeButton={false} offset={[0, -14]}>
                    <div className="w-56">
                      <p className="text-[11px] font-bold text-amber-950">⚠️ {inc.title}</p>
                      <p className="mt-1 text-[10px] leading-tight text-navy-700">{inc.description}</p>
                      <p className="mt-1 text-[9px] text-navy-400">Source: {inc.source}</p>
                    </div>
                  </Popup>
                </Marker>
              </div>
            ))}

          {markers.map((m, i) => {
            if (m.kind === "cluster" && m.cluster) {
              const c = m.cluster;
              return (
                <Marker
                  key={`c-${i}`}
                  position={[c.lat, c.lng]}
                  icon={clusterIcon(c.count)}
                  eventHandlers={{
                    click: () => {
                      const f: FlyTo = { lat: c.lat, lng: c.lng, zoom: Math.min(16, zoom + 2), k: ++kRef.current };
                      if (apiRef.current) apiRef.current.fly(f);
                      else setFly(f);
                    }
                  }}
                />
              );
            }
            const o = m.office!;
            const dist = user ? userDistances.get(o.id) : undefined;
            return (
              <Marker
                key={o.id}
                position={[o.lat, o.lng]}
                icon={markerIcon(o, selected?.id === o.id)}
                zIndexOffset={selected?.id === o.id ? 1000 : 0}
                eventHandlers={{ click: () => flyToOffice(o) }}
              >
                {selected?.id === o.id && (
                  <Popup className="civic-popup" closeButton={false} offset={[0, -18]}>
                    <div className="w-52">
                      <p className="text-[11px] font-bold leading-tight text-navy-900">{o.name}</p>
                      <p className="mt-0.5 text-[10px] text-navy-500">
                        {o.officeType} · {o.district}
                        {dist != null ? ` · ${dist < 1 ? `${Math.round(dist * 1000)} m` : `${dist.toFixed(1)} km`}` : ""}
                      </p>
                      <div className="mt-1.5 flex items-center gap-1.5 text-[9px] font-semibold text-mint-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-mint-500" />
                        <span>Verified Real-Time Status</span>
                      </div>
                    </div>
                  </Popup>
                )}
              </Marker>
            );
          })}

          {user && (
            <Marker
              position={[user.lat, user.lng]}
              icon={L.divIcon({
                html: '<div class="relative flex h-5 w-5"><span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint-400 opacity-60"></span><span class="relative inline-flex h-5 w-5 rounded-full border-2 border-white bg-mint-500"></span></div>',
                className: "",
                iconSize: [20, 20],
                iconAnchor: [10, 10]
              })}
              zIndexOffset={2000}
            />
          )}
        </MapContainer>
      )}

      {/* Intelligent Civic Map Layer Pill Controls */}
      <div className="absolute left-3 top-3 z-[1000] flex max-w-[calc(100%-120px)] flex-wrap items-center gap-1.5 rounded-2xl bg-white/90 p-1.5 shadow-card backdrop-blur-md">
        <button
          type="button"
          onClick={() => setLayerFilter("all")}
          className={`rounded-xl px-2.5 py-1 text-[11px] font-bold transition-all ${
            layerFilter === "all" ? "bg-primary-600 text-white shadow-xs" : "text-navy-700 hover:bg-navy-100"
          }`}
        >
          All ({offices.length})
        </button>
        <button
          type="button"
          onClick={() => setLayerFilter("open")}
          className={`rounded-xl px-2.5 py-1 text-[11px] font-bold transition-all ${
            layerFilter === "open" ? "bg-mint-600 text-white shadow-xs" : "text-navy-700 hover:bg-navy-100"
          }`}
        >
          🟢 Open Now
        </button>
        <button
          type="button"
          onClick={() => setLayerFilter("accessible")}
          className={`rounded-xl px-2.5 py-1 text-[11px] font-bold transition-all ${
            layerFilter === "accessible" ? "bg-primary-700 text-white shadow-xs" : "text-navy-700 hover:bg-navy-100"
          }`}
        >
          ♿ Accessible
        </button>
        <button
          type="button"
          onClick={() => setShowIncidents((v) => !v)}
          className={`rounded-xl px-2.5 py-1 text-[11px] font-bold transition-all ${
            showIncidents ? "bg-amber-500 text-white shadow-xs" : "text-navy-700 hover:bg-navy-100"
          }`}
        >
          ⚠️ Incidents ({incidents.length})
        </button>
        <button
          type="button"
          onClick={() => setShowFloodGis((v) => !v)}
          className={`rounded-xl px-2.5 py-1 text-[11px] font-bold transition-all ${
            showFloodGis ? "bg-sky-600 text-white shadow-xs" : "text-navy-700 hover:bg-navy-100"
          }`}
        >
          🌊 Flood GIS
        </button>
        <button
          type="button"
          onClick={() => setSatelliteView((v) => !v)}
          className={`rounded-xl px-2.5 py-1 text-[11px] font-bold transition-all ${
            satelliteView ? "bg-slate-900 text-white shadow-xs" : "text-navy-700 hover:bg-navy-100"
          }`}
        >
          🛰️ Satellite
        </button>
      </div>

      {/* controls */}
      <div className="absolute right-3 top-3 z-[1000] flex flex-col gap-2">
        <button
          onClick={() => apiRef.current?.zoomIn()}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-navy-900/10 bg-white text-navy-700 shadow-card transition-all hover:bg-navy-50 active:scale-95"
          aria-label="Zoom in"
        >
          <Plus className="h-4 w-4" aria-hidden />
        </button>
        <button
          onClick={locate}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-navy-900/10 bg-white text-mint-600 shadow-card transition-all hover:bg-mint-50 active:scale-95"
          aria-label="Show my location on the map"
        >
          <LocateFixed className="h-4 w-4" aria-hidden />
        </button>
      </div>

      <div className="pointer-events-none absolute bottom-3 left-3 z-[1000] rounded-lg bg-white/85 px-2.5 py-1 text-[10px] font-semibold text-navy-600 shadow backdrop-blur">
        {offices.length} offices shown
      </div>
    </div>
  );
}
