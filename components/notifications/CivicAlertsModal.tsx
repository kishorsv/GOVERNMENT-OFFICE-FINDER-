"use client";

import { useState } from "react";
import { Bell, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Modal } from "../ui/Modal";

interface CivicAlertsModalProps {
  isOpen: boolean;
  onClose: () => void;
  officeId?: string;
  officeName?: string;
}

export function CivicAlertsModal({ isOpen, onClose, officeId, officeName }: CivicAlertsModalProps) {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notifyDisruption, setNotifyDisruption] = useState(true);
  const [notifyStatus, setNotifyStatus] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email && !phone) {
      setError("Please provide an email or phone number.");
      return;
    }
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/notifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email || undefined,
          phone: phone || undefined,
          officeIds: officeId ? [officeId] : [],
          notifyOnDisruption: notifyDisruption,
          notifyOnStatusChange: notifyStatus
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to subscribe");

      setSubmitted(true);
      setTimeout(() => {
        onClose();
        setSubmitted(false);
      }, 2200);
    } catch (err: any) {
      setError(err.message || "Failed to subscribe. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal open={isOpen} onClose={onClose} title="Subscribe to Civic Alerts">
      <div className="p-5 sm:p-6">
        <div className="flex items-center gap-3 border-b border-navy-900/8 pb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
            <Bell className="h-5 w-5" aria-hidden />
          </div>
          <div>
            <h3 className="text-base font-bold text-navy-900">Civic Alerts & Disruption Feeds</h3>
            <p className="text-xs text-navy-500">
              {officeName ? `Stay notified on status updates for ${officeName}` : "Stay notified on civic advisories & disruptions"}
            </p>
          </div>
        </div>

        {submitted ? (
          <div className="my-6 rounded-2xl bg-mint-50 p-5 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-mint-600" />
            <h4 className="mt-3 text-sm font-bold text-navy-900">Subscription Active!</h4>
            <p className="mt-1 text-xs text-navy-600">
              You will receive alerts whenever verified notices or status changes are confirmed.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label className="block text-xs font-bold text-navy-700">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="mt-1.5 w-full rounded-xl border border-navy-900/12 bg-white px-3 py-2 text-xs text-navy-900 focus:border-primary-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-700">Mobile Number (SMS / WhatsApp Alerts)</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="mt-1.5 w-full rounded-xl border border-navy-900/12 bg-white px-3 py-2 text-xs text-navy-900 focus:border-primary-500 focus:outline-none"
              />
            </div>

            <div className="space-y-2 rounded-xl bg-surface p-3 text-xs">
              <label className="flex items-center gap-2 font-medium text-navy-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifyDisruption}
                  onChange={(e) => setNotifyDisruption(e.target.checked)}
                  className="rounded border-navy-300 text-primary-600 focus:ring-primary-500"
                />
                <span>Alert on weather disruptions & waterlogging access alerts</span>
              </label>
              <label className="flex items-center gap-2 font-medium text-navy-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifyStatus}
                  onChange={(e) => setNotifyStatus(e.target.checked)}
                  className="rounded border-navy-300 text-primary-600 focus:ring-primary-500"
                />
                <span>Alert on counter closures & temporary schedule adjustments</span>
              </label>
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
                className="inline-flex items-center gap-1.5 rounded-xl bg-primary-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-primary-700 disabled:opacity-50"
              >
                {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                Subscribe to Alerts
              </button>
            </div>
          </form>
        )}
      </div>
    </Modal>
  );
}
