"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function FloatingAiButton() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  if (pathname.startsWith("/ai") || pathname.startsWith("/admin")) return null;

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 0.8, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.6, type: "spring", stiffness: 260, damping: 20 }}
      className="fixed bottom-20 right-4 z-[480] md:bottom-6 md:right-6"
    >
      <Link
        href="/ai"
        className="group flex items-center gap-2.5 rounded-full bg-gradient-to-br from-primary-600 to-primary-800 py-3 pl-4 pr-5 text-sm font-bold text-white shadow-card-hover transition-all duration-300 hover:scale-[1.03] hover:shadow-glow"
        aria-label="Ask Civic AI — your guide to government services"
      >
        <span className="relative flex h-6 w-6 items-center justify-center">
          <Sparkles className="h-5 w-5" aria-hidden />
          <span className="absolute inset-0 animate-ping rounded-full bg-white/30" style={{ animationDuration: "2.4s" }} aria-hidden />
        </span>
        <span className="hidden sm:inline">Ask Civic AI</span>
        <span className="sm:hidden">AI</span>
      </Link>
    </motion.div>
  );
}
