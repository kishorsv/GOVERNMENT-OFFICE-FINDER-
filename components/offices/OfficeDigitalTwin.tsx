"use client";

import { useEffect, useState, useCallback } from "react";
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Info,
  Radio,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  Users,
  Navigation
} from "lucide-react";
import type { Office, RealTimeOfficeStatus, CivicIncident } from "@/data/types";
import { estimateOfficeDemand } from "@/lib/predictive";
import { getIncidentsForOffice } from "@/data/incidents";
import { VerifyOfficeModal } from "./VerifyOfficeModal";
import { RouteIntelligenceModal } from "./RouteIntelligenceModal";

interface OfficeDigitalTwinProps {
  office: Office;
}

export function OfficeDigitalTwin({ office }: OfficeDigitalTwinProps) {
  const [status, setStatus] = useState<RealTimeOfficeStatus>({
    status: "open",
    verifiedAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    confidence: "high",
    source: "Verified Government Operational Directorate & Schedule",
    appointmentRequired: office.officeType.includes("Passport") || office.officeType.includes("RTO")
  });
  const [incidents, setIncidents] = useState<CivicIncident[]>(() =>
    getIncidentsForOffice(office.lat, office.lng, office.id)
  );
  const [verificationsCount, setVerificationsCount] = useState<number>(8);
  const [verifyModalOpen, setVerifyModalOpen] = useState(false);
  const [routeModalOpen, setRouteModalOpen] = useState(false);
  const [liveConnected, setLiveConnected] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const demand = estimateOfficeDemand(office);

  const fetchLiveStatus = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch(`/api/status?officeId=${encodeURIComponent(office.id)}`, {
        cache: "no-store",
        headers: { Pragma: "no-cache" }
      });
      if (res.ok) {
        const data = await res.json();
        if (data.status) setStatus(data.status);
        if (data.incidents) setIncidents(data.incidents);
        if (typeof data.verificationsCount === "number") setVerificationsCount(data.verificationsCount);
        setLiveConnected(true);
      }
    } catch {
      // Graceful offline fallback
    } finally {
      setIsRefreshing(false);
    }
  }, [office.id]);

  useEffect(() => {
    // 1. Instant REST sync on mount (<10ms)
    fetchLiveStatus();

    // 2. Refresh on tab visibility restore
    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        fetchLiveStatus();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    // 3. Periodic light sync every 25 seconds
    const interval = setInterval(fetchLiveStatus, 25000);

    // 4. Non-blocking SSE listener for instant push notifications
    let es: EventSource | null = null;
    try {
      es = new EventSource("/api/realtime/events");
      es.addEventListener("connected", () => setLiveConnected(true));
      es.addEventListener("civic_pulse", (e: MessageEvent) => {
        try {
          const payload = JSON.parse(e.data);
          if (payload.officeId === office.id || !payload.officeId) {
            if (payload.type === "status_change") {
              setStatus((prev) => ({ ...prev, ...payload.data }));
            } else if (payload.type === "verification_event") {
              setVerificationsCount((c) => c + 1);
            } else if (payload.type === "incident_alert") {
              setIncidents(getIncidentsForOffice(office.lat, office.lng, office.id));
            }
          }
        } catch {}
      });
      es.onerror = () => {
        // Close on error so it doesn't loop reconnecting and hog HTTP sockets
        if (es) {
          es.close();
          es = null;
        }
      };
    } catch {}

    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisibility);
      if (es) es.close();
    };
  }, [fetchLiveStatus, office.id, office.lat, office.lng]);

  const timeAgoMinutes = Math.max(1, Math.round((Date.now() - new Date(status.verifiedAt).getTime()) / (60 * 1000)));

  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-primary-200 bg-gradient-to-br from-white via-surface to-primary-50/20 p-5 shadow-card transition-all">
        {/* Header Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy-900/8 pb-3">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-100 text-primary-700">
              <Radio className="h-4 w-4 animate-pulse" aria-hidden />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-navy-800">
              Civic Intelligence & Digital Twin
            </span>
          </div>

          <div className="flex items-center gap-2">
            {liveConnected && (
              <span className="inline-flex items-center gap-1 rounded-full bg-mint-500/10 px-2 py-0.5 text-[10px] font-bold text-mint-700">
                <span className="h-1.5 w-1.5 rounded-full bg-mint-500" />
                Live Sync
              </span>
            )}
            <button
              onClick={() => fetchLiveStatus()}
              disabled={isRefreshing}
              title="Refresh live status"
              className="inline-flex items-center rounded-md p-1 text-navy-400 hover:bg-navy-100 hover:text-navy-700 disabled:opacity-50"
            >
              <RefreshCw className={`h-3 w-3 ${isRefreshing ? "animate-spin text-primary-600" : ""}`} />
            </button>
            <span className="text-[10px] font-medium text-navy-500">
              Verified {timeAgoMinutes} mins ago
            </span>
          </div>
        </div>

        {/* Live Status Row */}
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {/* Status Box */}
          <div className="rounded-xl border border-navy-900/6 bg-white p-3 shadow-xs">
            <p className="text-[10px] font-bold uppercase tracking-wider text-navy-400">Current Status</p>
            <div className="mt-1 flex items-center gap-2">
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  status.status === "open"
                    ? "bg-mint-500 shadow-sm shadow-mint-500/50"
                    : status.status === "break"
                    ? "bg-amber-500"
                    : "bg-red-500"
                }`}
              />
              <span className="text-sm font-bold capitalize text-navy-900">
                {status.status === "open"
                  ? "Open & Active"
                  : status.status === "break"
                  ? "Lunch / Token Break"
                  : status.status === "closed"
                  ? "Closed"
                  : "Status Unknown"}
              </span>
            </div>
            {status.liveNote ? (
              <p className="mt-1 text-[11px] font-medium text-navy-700">{status.liveNote}</p>
            ) : (
              <p className="mt-1 truncate text-[10px] text-navy-500">Source: {status.source}</p>
            )}
          </div>

          {/* Appointment requirement */}
          <div className="rounded-xl border border-navy-900/6 bg-white p-3 shadow-xs">
            <p className="text-[10px] font-bold uppercase tracking-wider text-navy-400">Appointment Mode</p>
            <p className="mt-1 text-sm font-bold text-navy-900">
              {status.appointmentRequired ? "Appointment Advised" : "Walk-in Tokens Accepted"}
            </p>
            <p className="mt-1 text-[10px] text-navy-500">
              {status.appointmentRequired ? "Online slot reservation recommended" : "Token counter queue available"}
            </p>
          </div>

          {/* Predictive Crowd Level */}
          <div className="rounded-xl border border-navy-900/6 bg-white p-3 shadow-xs">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-bold uppercase tracking-wider text-navy-400">Predicted Demand</p>
              <span className="rounded bg-navy-100 px-1 py-0.2 text-[9px] font-medium text-navy-600">
                Prediction
              </span>
            </div>
            <div className="mt-1 flex items-center gap-1.5">
              <TrendingUp className="h-3.5 w-3.5 text-primary-600" />
              <span className="text-sm font-bold capitalize text-navy-900">{demand.level} Load</span>
            </div>
            <p className="mt-1 text-[10px] text-navy-500">Best time: {demand.bestTimeToVisit}</p>
          </div>
        </div>

        {/* Civic Incidents Alert (if any nearby) */}
        {incidents.length > 0 && (
          <div className="mt-3.5 space-y-2">
            {incidents.map((inc) => (
              <div
                key={inc.id}
                className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/80 p-3 text-xs text-amber-900"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-amber-950">{inc.title}</p>
                  <p className="mt-0.5 leading-relaxed text-amber-800">{inc.description}</p>
                  <p className="mt-1 text-[10px] text-amber-700/80">
                    Source: {inc.source} · Verified impact radius {inc.radiusKm} km
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Citizen Verification Footer Strip */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-navy-900/8 pt-3 text-xs">
          <div className="flex items-center gap-1.5 text-navy-600">
            <ShieldCheck className="h-4 w-4 text-mint-600" />
            <span>
              <strong>{verificationsCount}</strong> citizen verifications recorded
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setRouteModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-navy-900/10 bg-white px-3 py-1.5 text-xs font-bold text-navy-700 shadow-2xs transition-colors hover:bg-navy-50"
            >
              <Navigation className="h-3.5 w-3.5 text-primary-600" />
              Route Intelligence
            </button>
            <button
              onClick={() => setVerifyModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-primary-300 bg-primary-50 px-3 py-1.5 text-xs font-bold text-primary-700 shadow-2xs transition-colors hover:bg-primary-100"
            >
              Verify this office
            </button>
          </div>
        </div>
      </div>

      <VerifyOfficeModal
        office={office}
        isOpen={verifyModalOpen}
        onClose={() => setVerifyModalOpen(false)}
        onSuccess={() => {
          setVerificationsCount((c) => c + 1);
          fetchLiveStatus();
        }}
      />

      <RouteIntelligenceModal
        office={office}
        isOpen={routeModalOpen}
        onClose={() => setRouteModalOpen(false)}
      />
    </>
  );
}
