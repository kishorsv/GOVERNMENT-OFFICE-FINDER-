import { EventEmitter } from "events";

type RealtimeEventType = "status_change" | "incident_alert" | "verification_event" | "civic_alert";

export interface RealtimeEventPayload {
  type: RealtimeEventType;
  officeId?: string;
  incidentId?: string;
  data: any;
  timestamp: string;
}

class CivicRealtimeBus extends EventEmitter {
  constructor() {
    super();
    this.setMaxListeners(100);
  }

  broadcast(event: RealtimeEventPayload) {
    this.emit("civic_event", event);
  }

  subscribe(listener: (event: RealtimeEventPayload) => void) {
    this.on("civic_event", listener);
    return () => {
      this.off("civic_event", listener);
    };
  }
}

// Global singleton across hot reloads in development
const globalRealtime = global as unknown as { __civicRealtimeBus?: CivicRealtimeBus };

export const realtimeBus = globalRealtime.__civicRealtimeBus ?? new CivicRealtimeBus();
if (process.env.NODE_ENV !== "production") {
  globalRealtime.__civicRealtimeBus = realtimeBus;
}

/**
 * Dispatches a verified real-time event to all connected clients
 */
export function dispatchCivicEvent(type: RealtimeEventType, data: any, officeId?: string, incidentId?: string) {
  realtimeBus.broadcast({
    type,
    officeId,
    incidentId,
    data,
    timestamp: new Date().toISOString()
  });
}
