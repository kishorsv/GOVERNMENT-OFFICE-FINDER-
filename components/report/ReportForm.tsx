"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Flag, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "../ui/Toast";

export function ReportForm({ type, targetId, targetName }: { type: "office" | "service"; targetId: string; targetName: string }) {
  const [open, setOpen] = useState(false);
  const [issue, setIssue] = useState("");
  const [details, setDetails] = useState("");
  const [contact, setContact] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!issue.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, targetId, targetName, issue, details, contact })
      });
      if (res.ok) {
        toast("success", "Thanks! Your report has been submitted for review.");
        setOpen(false);
        setIssue("");
        setDetails("");
        setContact("");
      } else {
        toast("error", "Couldn't submit the report. Please try again.");
      }
    } catch {
      toast("error", "Network error — please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4">
      <AnimatePresence mode="wait" initial={false}>
        {!open ? (
          <motion.div key="closed" exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.15 }}>
            <p className="flex items-center gap-2 text-sm font-bold text-amber-800">
              <Flag className="h-4 w-4" aria-hidden /> Spot something wrong?
            </p>
            <p className="mt-1 text-xs leading-relaxed text-amber-800/80">
              Help us keep records accurate. Report incorrect or outdated information on this {type}.
            </p>
            <button onClick={() => setOpen(true)} className="mt-3 w-full rounded-xl border border-amber-300 bg-white px-4 py-2.5 text-xs font-bold text-amber-800 transition-colors hover:bg-amber-100">
              Report Incorrect Information
            </button>
          </motion.div>
        ) : (
          <motion.form key="open" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} onSubmit={submit} className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wide text-amber-800">Report: {targetName}</p>
            <div>
              <label htmlFor="report-issue" className="label-civic">What's incorrect?</label>
              <select
                id="report-issue"
                value={issue}
                onChange={(e) => setIssue(e.target.value)}
                className="input-civic"
                required
              >
                <option value="">Select an issue…</option>
                <option>Address or location is wrong</option>
                <option>Contact information is outdated</option>
                <option>Office is closed / moved</option>
                <option>Service or document details are inaccurate</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label htmlFor="report-details" className="label-civic">Details (optional)</label>
              <textarea
                id="report-details"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                rows={3}
                className="input-civic resize-none"
                placeholder="Tell us what you know — this helps reviewers verify."
              />
            </div>
            <div>
              <label htmlFor="report-contact" className="label-civic">Contact (optional)</label>
              <input
                id="report-contact"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className="input-civic"
                placeholder="Email — only if you'd like a follow-up"
                type="email"
              />
            </div>
            <div className="flex gap-2">
              <button type="submit" disabled={submitting} className="btn-primary flex-1 !py-2.5 text-xs">
                {submitting ? "Submitting…" : (<><Send className="h-3.5 w-3.5" aria-hidden /> Submit Report</>)}
              </button>
              <button type="button" onClick={() => setOpen(false)} className="btn-secondary !py-2.5 text-xs">
                Cancel
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
