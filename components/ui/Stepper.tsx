"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";

export function Stepper({ steps, current = 0 }: { steps: string[]; current?: number }) {
  const reduce = useReducedMotion();
  return (
    <ol className="relative space-y-0">
      {steps.map((step, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={i} className="relative flex gap-4 pb-8 last:pb-0">
            {i < steps.length - 1 && (
              <span
                className={`absolute left-[15px] top-8 h-[calc(100%-32px)] w-0.5 rounded-full ${done ? "bg-mint-400" : "bg-navy-100"}`}
                aria-hidden
              />
            )}
            <motion.span
              initial={reduce ? false : { scale: 0.6, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, type: "spring", stiffness: 300, damping: 20 }}
              className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold ${
                done
                  ? "border-mint-500 bg-mint-500 text-white"
                  : active
                    ? "border-primary-600 bg-primary-600 text-white shadow-glow"
                    : "border-navy-200 bg-white text-navy-400"
              }`}
              aria-hidden
            >
              {done ? <Check className="h-4 w-4" /> : i + 1}
            </motion.span>
            <div className="pt-1">
              <p className={`text-sm font-semibold ${active ? "text-primary-700" : "text-navy-800"}`}>{step}</p>
              {active && <p className="mt-0.5 text-xs text-navy-500">Current step</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
