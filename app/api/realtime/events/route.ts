import { NextRequest } from "next/server";
import { realtimeBus, type RealtimeEventPayload } from "@/lib/realtime";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const encoder = new TextEncoder();
  let cleanup: (() => void) | null = null;

  const stream = new ReadableStream({
    start(controller) {
      // Initial hello handshake
      controller.enqueue(
        encoder.encode(`event: connected\ndata: ${JSON.stringify({ status: "connected", at: new Date().toISOString() })}\n\n`)
      );

      const listener = (event: RealtimeEventPayload) => {
        try {
          controller.enqueue(encoder.encode(`event: civic_pulse\ndata: ${JSON.stringify(event)}\n\n`));
        } catch {
          // Closed stream
        }
      };

      cleanup = realtimeBus.subscribe(listener);

      // Keepalive heartbeat every 20 seconds
      const interval = setInterval(() => {
        try {
          controller.enqueue(encoder.encode(`: ping\n\n`));
        } catch {
          clearInterval(interval);
        }
      }, 20000);

      req.signal.addEventListener("abort", () => {
        clearInterval(interval);
        if (cleanup) cleanup();
      });
    },
    cancel() {
      if (cleanup) cleanup();
    }
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive"
    }
  });
}
