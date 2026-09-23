"use client";

import { useState } from "react";
import { CheckCircle2, ShieldCheck, X, AlertCircle, Loader2 } from "lucide-react";
import type { Office, OfficeOpenStatus } from "@/data/types";
import { Modal } from "../ui/Modal";

interface VerifyOfficeModalProps {
  office: Office;
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export function VerifyOfficeModal({ office, isOpen, onClose, onSuccess }: VerifyOfficeModalProps) {
  const [exists, setExists] = useState<boolean>(true);
  const [addressCorrect, setAddressCorrect] = useState<boolean>(true);
  const [phoneCorrect, setPhoneCorrect] = useState<boolean | null>(null);
  const [hoursCorrect, setHoursCorrect] = useState<boolean | null>(null);
  const [servicesAvailable, setServicesAvailable] = useState<boolean | null>(null);
  const [accessibilityCorrect, setAccessibilityCorrect] = useState<boolean | null>(null);
  const [reportedStatus, setReportedStatus] = useState<OfficeOpenStatus | "">("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/verification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          officeId: office.id,
          checks: {
            officeExists: exists,
            addressCorrect,
            phoneCorrect,
            hoursCorrect,
            servicesAvailable,
            accessibilityCorrect
          },
          reportedStatus: reportedStatus || undefined,
          notes: notes.trim() || undefined
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to submit verification");
      }

      setSubmitted(true);
      if (onSuccess) onSuccess();
      setTimeout(() => {
        onClose();
        setSubmitted(false);
      }, 2000);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal open={isOpen} onClose={onClose} title="Citizen Verification">
      <div className="p-5 sm:p-6">
        <div className="flex items-center gap-3 border-b border-navy-900/8 pb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint-50 text-mint-700">
            <ShieldCheck className="h-5 w-5" aria-hidden />
          </div>
          <div>
            <h3 className="text-base font-bold text-navy-900">Verify this Office</h3>
            <p className="text-xs text-navy-500">{office.name}</p>
          </div>
        </div>

        {submitted ? (
          <div className="my-6 rounded-2xl bg-mint-50 p-5 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-mint-600" />
            <h4 className="mt-3 text-sm font-bold text-navy-900">Verification Recorded!</h4>
            <p className="mt-1 text-xs text-navy-600">
              Thank you for helping other citizens with accurate ground information.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <p className="text-xs text-navy-600">
              Help maintain accurate civic data. Confirm the details you have personally observed:
            </p>

            <div className="space-y-2.5 rounded-xl border border-navy-900/8 bg-surface p-3.5 text-xs">
              <label className="flex items-center gap-2.5 cursor-pointer font-medium text-navy-800">
                <input
                  type="checkbox"
                  checked={exists}
                  onChange={(e) => setExists(e.target.checked)}
                  className="rounded border-navy-300 text-mint-600 focus:ring-mint-500"
                />
                <span>Office is active at this location</span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer font-medium text-navy-800">
                <input
                  type="checkbox"
                  checked={addressCorrect}
                  onChange={(e) => setAddressCorrect(e.target.checked)}
                  className="rounded border-navy-300 text-mint-600 focus:ring-mint-500"
                />
                <span>Address & building entrance are correct</span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer font-medium text-navy-800">
                <input
                  type="checkbox"
                  checked={hoursCorrect === true}
                  onChange={(e) => setHoursCorrect(e.target.checked ? true : null)}
                  className="rounded border-navy-300 text-mint-600 focus:ring-mint-500"
                />
                <span>Working hours match posted schedule</span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer font-medium text-navy-800">
                <input
                  type="checkbox"
                  checked={servicesAvailable === true}
                  onChange={(e) => setServicesAvailable(e.target.checked ? true : null)}
                  className="rounded border-navy-300 text-mint-600 focus:ring-mint-500"
                />
                <span>Public counters & token systems are active</span>
              </label>
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-700">
                Live Status Observation (if currently visiting)
              </label>
              <select
                value={reportedStatus}
                onChange={(e) => setReportedStatus(e.target.value as OfficeOpenStatus | "")}
                className="mt-1.5 w-full rounded-xl border border-navy-900/12 bg-white px-3 py-2 text-xs text-navy-800 focus:border-primary-500 focus:outline-none"
              >
                <option value="">Not currently at the office</option>
                <option value="open">🟢 Currently Open & Serving Citizens</option>
                <option value="break">🟡 Lunch / Token Break</option>
                <option value="closed">🔴 Closed / Counters Shut</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-700">Additional Ground Notes (optional)</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Tokens issued until 1:00 PM; wheelchair ramp is located at Gate 2."
                maxLength={400}
                rows={2}
                className="mt-1.5 w-full rounded-xl border border-navy-900/12 bg-white p-3 text-xs text-navy-800 placeholder:text-navy-400 focus:border-primary-500 focus:outline-none"
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 rounded-xl bg-red-50 p-2.5 text-xs text-red-700">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl px-4 py-2 text-xs font-semibold text-navy-600 hover:bg-navy-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-1.5 rounded-xl bg-mint-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-mint-700 disabled:opacity-50"
              >
                {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                Submit Verification
              </button>
            </div>
          </form>
        )}
      </div>
    </Modal>
  );
}
