"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  ExternalLink,
  Mic,
  Navigation,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  FileText,
  Clock,
  AlertCircle
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useGeolocation, useVoiceSearch } from "@/lib/hooks";
import type { AiBlock, AiResponse } from "@/lib/ai";
import { formatDistance } from "@/lib/geo";
import { VerificationBadge } from "../ui/VerificationBadge";
import { suggestedPrompts } from "@/lib/ai";

interface Message {
  role: "user" | "ai";
  text?: string;
  response?: AiResponse;
  error?: boolean;
}

const INITIAL_PROMPTS = suggestedPrompts();

function renderText(text: string) {
  return text.split("\n\n").map((para, i) => (
    <p key={i} className={i > 0 ? "mt-3" : ""}>
      {para.split(/(\*\*[^*]+\*\*)/g).map((part, j) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={j} className="font-bold text-navy-900">{part.slice(2, -2)}</strong>
        ) : (
          <span key={j}>{part}</span>
        )
      )}
    </p>
  ));
}

function AiBlockView({ block }: { block: AiBlock }) {
  switch (block.kind) {
    case "text":
      return <div className="text-[13.5px] leading-relaxed text-navy-700">{renderText(block.text ?? "")}</div>;
    case "service":
      return block.service ? (
        <Link href={`/services/${block.service.slug}`} className="group mt-3 flex items-center gap-3 rounded-2xl border border-primary-200 bg-primary-50/60 p-3.5 transition-colors hover:bg-primary-50">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-600 text-white">
            <Sparkles className="h-4 w-4" aria-hidden />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-bold text-navy-900 group-hover:text-primary-700">{block.service.name}</span>
            <span className="block truncate text-xs text-navy-500">{block.service.category} · {block.service.officeTypes[0] ?? "Various offices"}</span>
          </span>
          <ArrowRight className="h-4 w-4 shrink-0 text-primary-600 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
        </Link>
      ) : null;
    case "offices":
      return (
        <div className="mt-3 space-y-2">
          {block.text && <p className="text-xs font-bold uppercase tracking-wide text-navy-400">{block.text}</p>}
          {block.offices?.slice(0, 4).map((r) => (
            <div key={r.item.id} className="flex items-center justify-between gap-3 rounded-2xl border border-navy-900/8 bg-white p-3">
              <div className="min-w-0">
                <Link href={`/offices/${r.item.slug}`} className="block truncate text-[13px] font-bold text-navy-900 hover:text-primary-700">
                  {r.item.name}
                </Link>
                <p className="mt-0.5 truncate text-[11px] text-navy-500">
                  {r.item.officeType} · {r.item.district}
                  {r.distanceKm != null ? ` · ${formatDistance(r.distanceKm)}` : ""}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <VerificationBadge status={r.item.verification.status} showLabel={false} />
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${r.item.lat},${r.item.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50 text-primary-700 transition-colors hover:bg-primary-100"
                  aria-label={`Directions to ${r.item.name}`}
                >
                  <Navigation className="h-3.5 w-3.5" aria-hidden />
                </a>
              </div>
            </div>
          ))}
        </div>
      );
    case "source":
      return (
        <div className="mt-3 rounded-2xl border border-mint-200 bg-mint-50/60 p-3.5">
          <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-mint-700">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden /> Official Source
          </p>
          <div className="mt-2 space-y-1.5">
            {block.sources?.map((s) => (
              <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-2 text-[13px] font-semibold text-mint-800 hover:underline">
                {s.label} <ExternalLink className="h-3 w-3 shrink-0" aria-hidden />
              </a>
            ))}
          </div>
          {block.sources?.[0]?.lastVerified && (
            <p className="mt-2 text-[10px] text-navy-500">Last verified {new Date(block.sources[0].lastVerified).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>
          )}
        </div>
      );
    case "checklist":
      if (!block.checklist) return null;
      const cl = block.checklist;
      return (
        <div className="mt-3 overflow-hidden rounded-2xl border border-primary-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-navy-900/8 pb-2.5">
            <p className="flex items-center gap-1.5 text-xs font-bold text-navy-900">
              <FileText className="h-4 w-4 text-primary-600" aria-hidden />
              <span>Document Assistant: {cl.serviceName}</span>
            </p>
            <span className="rounded-full bg-primary-100 px-2 py-0.5 text-[10px] font-semibold text-primary-800">
              Verified Checklist
            </span>
          </div>

          <div className="mt-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-navy-500">Official Required Documents</p>
            <ul className="mt-1.5 space-y-1.5">
              {cl.officialRequirements.map((doc, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-navy-800">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mint-600" aria-hidden />
                  <div>
                    <span className="font-semibold">{doc.label}</span>
                    {doc.note && <span className="text-navy-500"> — {doc.note}</span>}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-3 border-t border-navy-900/8 pt-2.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-navy-500">Before Visiting the Office</p>
            <ul className="mt-1.5 space-y-1">
              {cl.beforeVisitingChecks.map((chk, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-navy-700">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" aria-hidden />
                  <div>
                    <span>{chk.check}</span>
                    {chk.note && <span className="block text-[10px] text-navy-500">{chk.note}</span>}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-surface p-2.5 text-[11px]">
            <span className="text-navy-600">⏱️ Processing: <strong>{cl.processingTime}</strong></span>
            <span className="text-navy-600">💰 Fees: <strong>{cl.fees}</strong></span>
          </div>
        </div>
      );
    case "notice":
      return (
        <p className="mt-3 rounded-xl bg-amber-50 px-3.5 py-2.5 text-[11px] leading-relaxed text-amber-800">
          ⚠️ {block.text}
        </p>
      );
    default:
      return null;
  }
}

function TypingDots() {
  return (
    <div className="flex items-center gap-1.5 px-1 py-2" aria-label="Civic AI is typing">
      {[0, 1, 2].map((i) => (
        <span key={i} className="h-2 w-2 rounded-full bg-primary-400 animate-typing-dot" style={{ animationDelay: `${i * 0.18}s` }} aria-hidden />
      ))}
    </div>
  );
}

export function CivicChat({ embedded = false }: { embedded?: boolean }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [thinking, setThinking] = useState(false);
  const { geo, request } = useGeolocation();
  const scrollRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const voice = useVoiceSearch((t) => setInput(t));

  const send = async (q: string) => {
    const text = q.trim();
    if (!text || busy) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setBusy(true);
    setThinking(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ q: text, lat: geo.status === "granted" ? geo.lat : null, lng: geo.status === "granted" ? geo.lng : null })
      });
      if (!res.ok) throw new Error("ai unavailable");
      const data: AiResponse = await res.json();
      // simulate streamed/typing reveal
      setThinking(false);
      setMessages((m) => [...m, { role: "ai", response: data }]);
    } catch {
      setThinking(false);
      setMessages((m) => [
        ...m,
        {
          role: "ai",
          error: true,
          response: {
            id: "err",
            intent: "error",
            grounded: false,
            provider: "local",
            blocks: [
              {
                kind: "text",
                text: "Civic AI is temporarily unavailable. Please try again shortly, or search services manually."
              }
            ],
            sources: []
          }
        }
      ]);
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [messages, thinking, reduce]);

  const locationGranted = geo.status === "granted";

  return (
    <div className={`flex flex-col ${embedded ? "h-[620px]" : "h-[calc(100dvh-210px)] min-h-[480px]"} overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-card-hover`}>
      {/* header */}
      <div className="flex items-center gap-3 border-b border-navy-900/8 bg-navy-950 px-5 py-4">
        <span className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 text-white">
          <Sparkles className="h-5 w-5" aria-hidden />
          <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-navy-950 bg-mint-400" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-white">CivicPulse AI</p>
          <p className="truncate text-[11px] text-white/55">
            Government Office & Service Discovery · Grounded in Verified Portals
          </p>
        </div>
        {locationGranted ? (
          <span className="rounded-full bg-mint-500/15 px-2.5 py-1 text-[10px] font-bold text-mint-300">📍 Using your location</span>
        ) : (
          <button onClick={request} className="rounded-full border border-white/15 px-2.5 py-1 text-[10px] font-bold text-white/70 transition-colors hover:bg-white/10">
            Use location
          </button>
        )}
      </div>

      {/* messages */}
      <div ref={scrollRef} className="chat-scroll min-h-0 flex-1 space-y-4 overflow-y-auto bg-surface/60 p-4 sm:p-5">
        {messages.length === 0 && (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
              <Sparkles className="h-7 w-7" aria-hidden />
            </div>
            <h2 className="mt-4 text-lg font-bold text-navy-900">Ask anything about government services</h2>
            <p className="mt-1 max-w-sm text-[13px] leading-relaxed text-navy-500">
              “Which office handles income certificates?”, “Find government hospitals near me”, “What documents do I
              need for a driving licence?”
            </p>
            <div className="mt-6 flex max-w-md flex-wrap justify-center gap-2">
              {INITIAL_PROMPTS.map((p) => (
                <button key={p} onClick={() => send(p)} className="chip">
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}

        <AnimatePresence initial={false}>
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className={m.role === "user" ? "flex justify-end" : "flex justify-start"}
            >
              {m.role === "user" ? (
                <div className="max-w-[85%] rounded-2xl rounded-br-md bg-primary-600 px-4 py-3 text-sm font-medium text-white shadow-card">
                  {m.text}
                </div>
              ) : m.response ? (
                <div className="max-w-[94%] rounded-2xl rounded-bl-md border border-navy-900/8 bg-white p-4 shadow-card">
                  {m.response.blocks.map((b, bi) => (
                    <AiBlockView key={bi} block={b} />
                  ))}
                  {m.error && (
                    <div className="mt-2">
                      <button onClick={() => send(m.text ?? "")} className="btn-secondary !py-1.5 text-xs">
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Retry
                      </button>
                    </div>
                  )}
                </div>
              ) : null}
            </motion.div>
          ))}
        </AnimatePresence>

        {thinking && (
          <div className="flex justify-start">
            <div className="rounded-2xl rounded-bl-md border border-navy-900/8 bg-white px-4 py-2 shadow-card">
              <TypingDots />
            </div>
          </div>
        )}
      </div>

      {/* input */}
      <div className="border-t border-navy-900/8 bg-white p-3.5">
        <div className="flex items-center gap-2">
          <button
            onClick={voice.toggle}
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${voice.listening ? "animate-pulse bg-red-100 text-red-600" : "bg-surface text-navy-500 hover:bg-primary-50 hover:text-primary-600"}`}
            aria-label={voice.listening ? "Stop voice input" : "Voice input"}
            disabled={!voice.supported}
          >
            <Mic className="h-5 w-5" aria-hidden />
          </button>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send(input)}
            placeholder="Ask Civic AI… e.g. Where can I apply for a pension?"
            className="input-civic !py-3"
            aria-label="Message Civic AI"
          />
          <button
            onClick={() => send(input)}
            disabled={busy || !input.trim()}
            className="btn-primary h-11 w-11 shrink-0 !rounded-xl !px-0 disabled:opacity-40"
            aria-label="Send message"
          >
            <Send className="h-4 w-4" aria-hidden />
          </button>
        </div>
        <p className="mt-2 px-1 text-center text-[10px] leading-relaxed text-navy-400">
          Civic AI answers from the verified CivicFind knowledge base and always shows its sources. It is not a
          government officer and never gives application status.
        </p>
      </div>
    </div>
  );
}


