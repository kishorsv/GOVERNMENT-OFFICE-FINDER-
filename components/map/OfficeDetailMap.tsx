"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { useState } from "react";
import type { Office } from "@/data/types";
import { MapUnavailable } from "../ui/States";

const EMOJI: Record<string, string> = {
  administrative: "🏛️",
  healthcare: "🏥",
  police: "👮",
  fire: "🚒",
  transport: "🚌",
  postal: "📮",
  education: "🎓",
  employment: "💼",
  agriculture: "🌾",
  judiciary: "⚖️",
  housing: "🏠",
  "social-welfare": "👩‍👧",
  election: "🗳️",
  accessibility: "♿"
};

const COLORS: Record<string, string> = {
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

export function OfficeDetailMap({ office }: { office: Office }) {
  const [tileError, setTileError] = useState(false);

  if (tileError) {
    return <MapUnavailable />;
  }

  const color = COLORS[office.category] ?? "#2451DC";
  const icon = L.divIcon({
    html: `<div class="civic-marker selected"><div class="pulse" style="background:${color}66"></div><div class="pin" style="background:${color}"><span>${EMOJI[office.category] ?? "🏛️"}</span></div></div>`,
    className: "",
    iconSize: [34, 34],
    iconAnchor: [17, 17]
  });

  return (
    <MapContainer
      center={[office.lat, office.lng]}
      zoom={15}
      className="h-[280px] w-full rounded-2xl"
      scrollWheelZoom={false}
      style={{ zIndex: 0 }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        eventHandlers={{ tileerror: () => setTileError(true) }}
      />
      <Marker position={[office.lat, office.lng]} icon={icon}>
        <Popup closeButton={false}>
          <div className="w-48">
            <p className="text-[11px] font-bold leading-tight text-navy-900">{office.name}</p>
            <p className="mt-0.5 text-[10px] text-navy-500">{office.address}</p>
          </div>
        </Popup>
      </Marker>
    </MapContainer>
  );
}
