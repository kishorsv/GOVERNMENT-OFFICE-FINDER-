"use client";

import { useState } from "react";
import {
  Accessibility,
  AlertTriangle,
  Bus,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  ShieldCheck,
  Zap
} from "lucide-react";
import type { Office } from "@/data/types";
import { Modal } from "../ui/Modal";
import { getIncidentsForOffice } from "@/data/incidents";

interface RouteIntelligenceModalProps {
  office: Office;
  isOpen: boolean;
  onClose: () => void;
  userLocation?: { lat: number; lng: number } | null;
}

type RoutePreference = "shortest" | "accessible" | "transit" | "status_ready";

export function RouteIntelligenceModal({
  office,
  isOpen,
  onClose,
  userLocation
}: RouteIntelligenceModalProps) {
  const [preference, setPreference] = useState<RoutePreference>("shortest");

  const incidents = getIncidentsForOffice(office.lat, office.lng, office.id);
  const originStr = userLocation ? `${userLocation.lat},${userLocation.lng}` : "";
  const destinationStr = `${office.lat},${office.lng}`;

  const googleMapsUrl = originStr
    ? `https://www.google.com/maps/dir/?api=1&origin=${originStr}&destination=${destinationStr}&travelmode=${
        preference === "transit" ? "transit" : "driving"
      }`
    : `https://www.google.com/maps/dir/?api=1&destination=${destinationStr}`;

  return (
    <Modal open={isOpen} onClose={onClose} title="Route & Travel Intelligence">
      <div className="p-5 sm:p-6">
        <div className="flex items-center gap-3 border-b border-navy-900/8 pb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
            <Navigation className="h-5 w-5" aria-hidden />
          </div>
          <div>
            <h3 className="text-base font-bold text-navy-900">Journey Planner to {office.name}</h3>
            <p className="text-xs text-navy-500">
              Multi-factor route assistance evaluating accessibility, live status, and road disruptions.
            </p>
          </div>
        </div>

        {/* Preference Tabs */}
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <button
            type="button"
            onClick={() => setPreference("shortest")}
            className={`flex flex-col items-center rounded-xl border p-2.5 text-center text-xs font-semibold transition-all ${
              preference === "shortest"
                ? "border-primary-600 bg-primary-50 text-primary-700 shadow-2xs"
                : "border-navy-900/10 text-navy-600 hover:bg-navy-50"
            }`}
          >
            <Zap className="mb-1 h-4 w-4" />
            <span>Shortest Time</span>
          </button>

          <button
            type="button"
            onClick={() => setPreference("accessible")}
            className={`flex flex-col items-center rounded-xl border p-2.5 text-center text-xs font-semibold transition-all ${
              preference === "accessible"
                ? "border-primary-600 bg-primary-50 text-primary-700 shadow-2xs"
                : "border-navy-900/10 text-navy-600 hover:bg-navy-50"
            }`}
          >
            <Accessibility className="mb-1 h-4 w-4" />
            <span>Step-Free / Accessible</span>
          </button>

          <button
            type="button"
            onClick={() => setPreference("transit")}
            className={`flex flex-col items-center rounded-xl border p-2.5 text-center text-xs font-semibold transition-all ${
              preference === "transit"
                ? "border-primary-600 bg-primary-50 text-primary-700 shadow-2xs"
                : "border-navy-900/10 text-navy-600 hover:bg-navy-50"
            }`}
          >
            <Bus className="mb-1 h-4 w-4" />
            <span>Public Transit</span>
          </button>

          <button
            type="button"
            onClick={() => setPreference("status_ready")}
            className={`flex flex-col items-center rounded-xl border p-2.5 text-center text-xs font-semibold transition-all ${
              preference === "status_ready"
                ? "border-primary-600 bg-primary-50 text-primary-700 shadow-2xs"
                : "border-navy-900/10 text-navy-600 hover:bg-navy-50"
            }`}
          >
            <Clock className="mb-1 h-4 w-4" />
            <span>Status-Aware</span>
          </button>
        </div>

        {/* Selected Preference Guidance Card */}
        <div className="mt-4 rounded-2xl border border-navy-900/8 bg-surface p-4 text-xs leading-relaxed text-navy-700">
          {preference === "shortest" && (
            <div>
              <p className="font-bold text-navy-900">Direct Route Preference</p>
              <p className="mt-1">
                Navigates via the fastest road corridor. Please note that traffic congestion or road works may impact
                travel times during morning peak hours (9:30 AM – 11:30 AM).
              </p>
            </div>
          )}

          {preference === "accessible" && (
            <div>
              <p className="font-bold text-navy-900">Step-Free & Wheelchair Accessibility Check</p>
              <div className="mt-2 space-y-1">
                <p className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-mint-600" />
                  <span>
                    Wheelchair Access:{" "}
                    <strong>{office.accessibility.wheelchairAccess ? "Verified Available" : "Unverified / Check at entrance"}</strong>
                  </span>
                </p>
                <p className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-mint-600" />
                  <span>
                    Designated Parking:{" "}
                    <strong>{office.accessibility.parking ? "Available" : "Limited street parking"}</strong>
                  </span>
                </p>
              </div>
            </div>
          )}

          {preference === "transit" && (
            <div>
              <p className="font-bold text-navy-900">Bus & Metro Connectivity</p>
              <p className="mt-1">
                Connects through nearest BMTC bus stages and Namma Metro stations within {office.city}. Carry exact change
                or transit smartcard.
              </p>
            </div>
          )}

          {preference === "status_ready" && (
            <div>
              <p className="font-bold text-navy-900">Pre-Departure Advisory</p>
              <p className="mt-1">
                Working schedule: {office.workingHours?.days || "Mon - Fri"} ({office.workingHours?.hours || "10:00 - 17:30"}).
                Token distribution typically halts 60-90 minutes prior to closing time.
              </p>
            </div>
          )}

          {incidents.length > 0 && (
            <div className="mt-3 flex items-start gap-2 rounded-xl bg-amber-50 p-2.5 text-[11px] text-amber-900">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
              <span>
                Caution: {incidents.length} active road or weather disruption alert(s) in this sector.
              </span>
            </div>
          )}
        </div>

        {/* Action Button */}
        <div className="mt-5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl px-4 py-2 text-xs font-semibold text-navy-600 hover:bg-navy-50"
          >
            Close
          </button>
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-primary-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-primary-700"
          >
            <Navigation className="h-3.5 w-3.5" />
            Launch GPS Navigation
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </Modal>
  );
}
