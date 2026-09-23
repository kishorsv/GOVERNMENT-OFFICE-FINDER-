import { NextRequest } from "next/server";
import { realtimeBus, type RealtimeEventPayload } from "@/lib/realtime";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const encoder = new TextEncoder();
  let cleanup: (() => void) | null = null;
  let interval: NodeJS.Timeout | null = null;

  const stream = new ReadableStream({
    start(controller) {
      // Send initial handshake
      try {
        controller.enqueue(
          encoder.encode(`event: connected\ndata: ${JSON.stringify({ status: "connected", at: new Date().toISOString() })}\n\n`)
        );
      } catch {
        return;
      }

      const listener = (event: RealtimeEventPayload) => {
        try {
          controller.enqueue(encoder.encode(`event: civic_pulse\ndata: ${JSON.stringify(event)}\n\n`));
        } catch {
          safeClose();
        }
      };

      cleanup = realtimeBus.subscribe(listener);

      // Keepalive heartbeat
      interval = setInterval(() => {
        try {
          controller.enqueue(encoder.encode(`: ping\n\n`));
        } catch {
          safeClose();
        }
      }, 15000);

      function safeClose() {
        if (interval) {
          clearInterval(interval);
          interval = null;
        }
        if (cleanup) {
          cleanup();
          cleanup = null;
        }
        try {
          controller.close();
        } catch {}
      }

      req.signal.addEventListener("abort", safeClose);
    },
    cancel() {
      if (interval) clearInterval(interval);
      if (cleanup) cleanup();
    }
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform, no-store, must-revalidate",
      "Connection": "keep-alive",
      "X-Accel-Buffering": "no"
    }
  });
}
